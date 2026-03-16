import * as Pont from 'pont-engine'
import { BaseClass, CodeGenerator, Interface, Mod, Property, Surrounding } from 'pont-engine'
import { StandardDataType } from 'pont-engine/lib/compatible/standard'

export default class MyGenerator extends CodeGenerator {
  // 获取接口内容的函数
  //  路径处理
  // 生成ResponseDto注释的方法
  generateResponseDtoComment(inter: Interface): string {
    if (!inter.responseType) {
      return ''
    }

    // 解析响应类型，提取实际的类型名称
    const responseType = inter.responseType
    let mainTypeName = responseType

    // 处理泛型类型，如 RestResponse<Array<RoleVo>>
    if (responseType.includes('<')) {
      mainTypeName = responseType.split('<')[0].replace(/.*\./, '')
    }

    // 尝试从基类中查找对应的类型
    const baseClass = this.dataSource.baseClasses.find((base) => base.name === mainTypeName)

    if (!baseClass) {
      return `\n * ResponseDto: ${responseType}`
    }

    // 生成带层级的字段结构注释
    const fieldsComment = this.generateFieldsComment(baseClass, 1, responseType)

    return `\n * ResponseDto: ${responseType}\n * 字段结构:\n${fieldsComment}`
  }

  // 递归生成字段结构注释
  generateFieldsComment(baseClass: BaseClass, indentLevel: number, fullType?: string, depth: number = 0): string {
    // 限制递归深度，防止无限递归
    if (depth > 5) {
      return ''
    }

    const indent = ' '.repeat(indentLevel * 2)

    // 提取泛型参数类型映射
    const genericTypeMap = this.extractGenericTypes(fullType)

    return baseClass.properties
      .map((prop) => {
        const type = prop.dataType.generateCode()
        let fieldLine = ` * ${indent}${prop.name}: ${type}${prop.description ? ` - ${prop.description}` : ''}`

        // 处理泛型类型参数，特别是data字段
        if (prop.name === 'data' && fullType) {
          // 提取泛型参数，如 RestResponse<Array<RoleVo>> 中的 Array<RoleVo>
          const genericMatch = fullType.match(/<(.*)>/)
          if (genericMatch) {
            const genericType = genericMatch[1]
            // 处理复杂类型
            fieldLine = this.processGenericType(fieldLine, genericType, indent, indentLevel, depth + 1)
          }
        } else {
          // 检查是否是复杂类型，尝试递归生成
          let typeName = type.replace(/<.*>/, '').replace(/.*\./, '')
          let nestedFullType = undefined

          // 处理泛型参数类型，如 T0, T1 等
          if (typeName.match(/^T\d+$/)) {
            const genericParam = typeName
            if (genericTypeMap[genericParam]) {
              typeName = genericTypeMap[genericParam].replace(/.*\./, '')
              nestedFullType = genericTypeMap[genericParam]
            }
          } else if (type.includes('<')) {
            // 处理泛型类型，如 Array<T0>, DataGrid<T0> 等
            const genericMatch = type.match(/<(.*)>/)
            if (genericMatch) {
              const innerType = genericMatch[1]
              // 处理泛型参数类型
              if (innerType.match(/^T\d+$/)) {
                const genericParam = innerType
                if (genericTypeMap[genericParam]) {
                  nestedFullType = genericTypeMap[genericParam]
                }
              } else {
                nestedFullType = innerType
              }
            }
          }

          const nestedClass = this.dataSource.baseClasses.find((base) => base.name === typeName)

          if (nestedClass) {
            const nestedFields = this.generateFieldsComment(nestedClass, indentLevel + 1, nestedFullType, depth + 1)
            fieldLine += '\n' + nestedFields
          }
        }

        return fieldLine
      })
      .join('\n')
  }

  // 提取泛型参数类型映射
  extractGenericTypes(fullType?: string): Record<string, string> {
    const typeMap: Record<string, string> = {}
    if (!fullType) {
      return typeMap
    }

    // 处理嵌套的泛型类型，如 RestResponse<DataGrid<UserApiVoResponse>>
    // 首先提取最内层的泛型类型
    let innerType = fullType
    while (innerType.includes('<')) {
      // 找到最内层的泛型类型
      const lastOpeningBracket = innerType.lastIndexOf('<')
      const lastClosingBracket = innerType.lastIndexOf('>')
      if (lastOpeningBracket > 0 && lastClosingBracket > lastOpeningBracket) {
        innerType = innerType.substring(lastOpeningBracket + 1, lastClosingBracket)
      } else {
        break
      }
    }

    // 为所有T0, T1等泛型参数设置为最内层的类型
    // 这样可以确保在处理DataGrid<T0>时，T0会被解析为具体的类型
    typeMap['T0'] = innerType
    typeMap['T1'] = innerType
    typeMap['T2'] = innerType

    return typeMap
  }

  // 解析泛型参数
  parseGenericArgs(args: string): string[] {
    const result: string[] = []
    let current = ''
    let depth = 0

    for (const char of args) {
      if (char === '<') {
        depth++
        current += char
      } else if (char === '>') {
        depth--
        current += char
      } else if (char === ',' && depth === 0) {
        result.push(current.trim())
        current = ''
      } else {
        current += char
      }
    }

    if (current.trim()) {
      result.push(current.trim())
    }

    return result
  }

  // 处理泛型类型
  processGenericType(
    fieldLine: string,
    genericType: string,
    indent: string,
    indentLevel: number,
    depth: number = 0
  ): string {
    try {
      // 限制递归深度，防止无限递归
      if (depth > 5) {
        return fieldLine
      }

      // 处理 Array<Type> 类型
      if (genericType.includes('Array<')) {
        const arrayMatch = genericType.match(/Array<(.*)>/)
        if (arrayMatch && arrayMatch[1]) {
          const itemType = arrayMatch[1]
          // 提取具体类型名称，如 defs.base.RoleVo 中的 RoleVo
          const typeName = itemType.replace(/.*\./, '')
          const nestedClass = this.dataSource.baseClasses.find((base) => base.name === typeName)
          if (nestedClass) {
            // fieldLine += '\n' + ` * ${indent}  数组元素类型: ${typeName}`
            const nestedFields = this.generateFieldsComment(nestedClass, indentLevel + 2, itemType, depth + 1)
            fieldLine += '\n' + nestedFields
          } else {
            // 处理嵌套的泛型类型，如 Array<Array<Type>>
            fieldLine = this.processGenericType(fieldLine, itemType, indent + '  ', indentLevel + 2, depth + 1)
          }
        }
      } else if (genericType.includes('<')) {
        // 处理其他泛型类型，如 DataGrid<RoleVo>
        const typeName = genericType.split('<')[0].replace(/.*\./, '')
        const nestedClass = this.dataSource.baseClasses.find((base) => base.name === typeName)
        if (nestedClass) {
          fieldLine += '\n' + ` * ${indent}  类型: ${typeName}`
          // 提取泛型参数，如 DataGrid<UserApiVoResponse> 中的 UserApiVoResponse
          const genericMatch = genericType.match(/<(.*)>/)
          if (genericMatch) {
            const innerType = genericMatch[1]
            // 为DataGrid类型创建一个特殊的类型映射，确保T0能够解析为具体类型
            const typeMap: Record<string, string> = {}
            typeMap['T0'] = innerType
            // 直接处理DataGrid的rows字段，并跳过rows字段的常规处理以避免重复
            let hasHandledRows = false
            if (nestedClass.properties) {
              const rowsProp = nestedClass.properties.find((prop) => prop.name === 'rows')
              if (rowsProp && rowsProp.dataType.generateCode().includes('Array<T0>')) {
                const itemTypeName = innerType.replace(/.*\./, '')
                const itemClass = this.dataSource.baseClasses.find((base) => base.name === itemTypeName)
                if (itemClass) {
                  fieldLine += '\n' + ` * ${indent}  rows: Array<T0> - 记录页列表`
                  // fieldLine += '\n' + ` * ${indent}    数组元素类型: ${itemTypeName}`
                  const nestedFields = this.generateFieldsComment(itemClass, indentLevel + 3, innerType, depth + 1)
                  fieldLine += '\n' + nestedFields
                  hasHandledRows = true
                }
              }
            }
            // 处理DataGrid的其他字段（排除rows）
            const otherProps = nestedClass.properties?.filter((prop) => prop.name !== 'rows') || []
            if (otherProps.length > 0) {
              const tempClass = { ...nestedClass, properties: otherProps }
              const nestedFields = this.generateFieldsComment(tempClass, indentLevel + 1, genericType, depth + 1)
              if (nestedFields) {
                fieldLine += '\n' + nestedFields
              }
            }
          } else {
            const nestedFields = this.generateFieldsComment(nestedClass, indentLevel + 1, genericType, depth + 1)
            fieldLine += '\n' + nestedFields
          }
        }
      } else {
        // 处理简单类型
        const typeName = genericType.replace(/.*\./, '')
        const nestedClass = this.dataSource.baseClasses.find((base) => base.name === typeName)
        if (nestedClass) {
          const nestedFields = this.generateFieldsComment(nestedClass, indentLevel + 1, undefined, depth + 1)
          fieldLine += '\n' + nestedFields
        }
      }
    } catch (error) {
      // 出错时返回原始字段行，确保生成过程不会中断
      console.error('处理泛型类型时出错:', error)
    }
    return fieldLine
  }

  getInterfaceContent(inter: Interface) {
    // 将接口方法转换为小写
    const method = inter.method.toLowerCase()
    let query = ''
    // 获取请求体参数的代码
    const body = inter.getBodyParamsCode()
    //  特定接口的参数数据类型
    if (inter.name === 'checkBehaviorCaptcha') {
      console.log(inter.parameters[0].dataType.typeArgs)
    }
    let params
    // 注意这里使用 inter.path 而不是 path
    let originalPath = inter.path
    let path = originalPath
    // 函数参数
    let argumentStr = ''
    // axios参数
    let optionsStr = ''

    // 删除路径中的 /** 后缀
    if (path.endsWith('/**')) {
      path = path.substring(0, path.length - 3)
      // 确保路径以 / 结尾
      // if (path.length > 0 && !path.endsWith('/')) {
      //   path = path + '/';
      // }
      // 处理空路径的情况
      if (path === '') {
        path = '/'
      }
    }

    if (originalPath.includes('{')) {
      const regex = /(?<=\{)(.+?)(?=})/g
      params =
        originalPath
          .match(regex)
          ?.map((item) => {
            const prop = inter.parameters.filter((param) => param.in === 'path').find((param) => param.name === item)
            return item + ': ' + prop?.dataType.generateCode(item)
          })
          .join(', ') || ''
      path = path.replace(/[{]/g, '${')
      argumentStr += params
    }

    const queryExist = inter.parameters.filter((param) => param.in === 'query').length > 0

    if (queryExist) {
      const interfaceName = 'I' + inter.name.slice(0, 1).toUpperCase() + inter.name.slice(1) + 'ParamsDto'
      query = `interface ${interfaceName} {
      ${inter.parameters
        .filter((param) => param.in === 'query')
        .map((param) => param.toPropertyCode(Surrounding.typeScript, true))
        .join('')}
     }`
      optionsStr += 'params: data, ' //query 参数使用 params 字段
      argumentStr += (argumentStr.length ? ', ' : '') + 'data: ' + interfaceName //params
    }

    let tempBody = ''
    if (body) {
      /**
       * TODO 生成类型嵌套层级超过两层时，pont不能正确解析，需要手动处理
       * issues https://github.com/alibaba/pont/issues/389  若后续版本更新可进行升级替换
       * 最开始想通过api-lock.json中的dataType字段进行判断，但发现pont解析时，dataType字段为空
       *
       * 下列方法仅仅只针对了checkBehaviorCaptcha接口Body参数，对baseClass等无效，其实还可以通过修改api-lock.json中的dataType字段进行判断
       * 或许可以尝试怎么再在生成api-lock.json时，直接完成遍历多层结构
       */
      switch (inter.name) {
        case 'checkBehaviorCaptcha':
          tempBody = 'Array<Array<number>>'
          break
        default:
          break
      }

      // 如果已经有 query 参数，使用不同的参数名
      if (queryExist) {
        argumentStr += (argumentStr.length ? ', ' : '') + 'body: ' + (tempBody || body)
        optionsStr += 'data: body, '
      } else {
        argumentStr += (argumentStr.length ? ', ' : '') + 'data: ' + (tempBody || body)
        optionsStr += 'data, '
      }
    }

    argumentStr += argumentStr.length ? ', ' : ''
    // 设置请求头内容类型
    const contentType = inter.consumes?.[0] || 'application/json'
    const headers = inter.consumes ? `\nheaders: { \n'Content-Type': '${contentType}' \n},` : ''
    // 返回接口内容的代码
    return `
  import { http } from '@/http'
  import type { RequestConfig } from '@/http/types'

  ${queryExist ? 'export ' + query : ''}
      
  /**
   * @description ${inter.description}
   * ${this.generateResponseDtoComment(inter)}
   */
  export const ${inter.name} = async (${argumentStr}options?: RequestConfig) => {
    return await http.request<${inter.responseType}>(
      '${method}',
      \`${path}\`,
      {${optionsStr ? optionsStr : ''}${headers}},
      options,
    );
  };
 `
  }

  /** 获取接口类和基类的总的 index 入口文件代码 */
  getIndex() {
    return `
    import * as defs from './baseClass'
    import * as mods from './mods'

    export { defs, mods }
  `
  }

  /** 获取模块的 index 入口文件 */
  getModIndex(mod: Mod) {
    let exportPath = 'export { '
    const importPath = mod.interfaces.map((i: Interface, index: number) => {
      if (index === 0) {
        exportPath += i.name
      } else {
        exportPath += ', ' + i.name
      }
      return `import { ${i.name} } from './${i.name}';`
    })
    return `
      ${importPath.join('\n')}
  
      ${exportPath} };
      `
  }

  /** 获取所有模块的 index 入口文件 */
  getModsIndex() {
    let exportPath = 'export { '
    const importPath = this.dataSource.mods.map((mod: Mod, index: number) => {
      if (index === 0) {
        exportPath += mod.name
      } else {
        exportPath += ', ' + mod.name
      }
      return `import * as ${mod.name} from './${mod.name}'\n`
    })
    return `
    ${importPath.join('')}

    ${exportPath} };
    `
  }

  /** 实体类添加类型 */
  getBaseClassesIndex(): string {
    const classCodeList = this.dataSource.baseClasses.map((base: BaseClass) => {
      return `
      class ${base.name}${base.templateArgs && base.templateArgs.length ? `<${base.templateArgs.map((_, index) => `T${index}`).join(', ')}>` : ''} {
        ${base.properties
          .map((property: Property) => {
            const index = base.templateArgs.findIndex((ele) => ele.typeName === property.dataType.typeName)

            let value = property.toPropertyCode(Surrounding.typeScript, true).slice(0, -1)
            if (index !== -1) {
              // 复写这个部分
              // 直接判断是否相等 相等然后找到匹配的泛型，放进去
              const fieldTypeDeclaration = `${property.required ? '' : '?'}: T${index}`
              value = `
              /** ${property.description || property.name} */
              ${property.name}${fieldTypeDeclaration}`
            }

            value += ' = ' + property.dataType.getInitialValue()

            // 由于 pont 没有对 number 类型进行处理，初始值给了 undefined
            // 所以这里需要将基类属性类型为number的初始值 改为 0
            if (property.dataType.typeName === 'number') {
              value = value.replace(/undefined/g, '0')
            }
            // 对可选值进行undefined处理
            if (!property.required) {
              value = value.replace(/=.+/, '= undefined')
            }
            return value
          })
          .join('\n')}
      }
    `
    })

    return classCodeList.map((classCode) => `export ${classCode}`).join('\n')
  }

  getBaseClassInDeclaration(base: BaseClass) {
    if (base.templateArgs && base.templateArgs.length) {
      return `class ${base.name}<${base.templateArgs.map((_, index) => `T${index}`).join(', ')}> {
        ${base.properties
          .map((prop) => {
            const index = base.templateArgs.findIndex((ele) => ele.typeName === prop.dataType.typeName)
            if (index !== -1) {
              // 复写这个部分
              // 直接判断是否相等 相等然后找到匹配的泛型，放进去
              const fieldTypeDeclaration = `: T${index}`
              return `
              /** ${prop.description || prop.name} */
              ${prop.name}${fieldTypeDeclaration};`
            }
            // 等于-1可能是array套嵌
            const deepArgs: (deepProp: StandardDataType) => void = function (deepProp: StandardDataType) {
              // const deepArgs: Function = function (deepProp: StandardDataType) {
              const index = base.templateArgs.findIndex((ele) => ele.typeName === deepProp.typeName)
              if (index !== -1) {
                return `Array<T${index}>`
              }
              if (deepProp.typeName === 'Array') {
                const len = deepProp.typeArgs.length
                for (let i = 0; i < len; i++) {
                  const arg = deepProp.typeArgs[i]
                  const result = deepArgs(arg)
                  if (result !== undefined) {
                    return result
                  }
                }
              }
              return false
            }

            if (prop.dataType.typeName === 'Array') {
              const len = prop.dataType.typeArgs.length
              for (let i = 0; i < len; i++) {
                const arg = prop.dataType.typeArgs[i]
                const result = deepArgs(arg)
                if (result !== undefined) {
                  return `
                  /** ${prop.description || prop.name} */
                  ${prop.name}: ${result};`
                }
              }
            }
            return prop.toPropertyCode(Surrounding.typeScript, true)
          })
          .join('\n')}
      }
      `
    }
    return `class ${base.name} {
        ${base.properties.map((prop) => prop.toPropertyCode(Surrounding.typeScript, true)).join('\n')}
      }
    `
  }

  /** 获取总的类型定义代码 */
  getDeclaration(): string {
    return `
      type ObjectMap<Key extends string | number | symbol, Value> = {
        [key in Key]: Value;
      }

      ${this.getCommonDeclaration()}

      ${this.getBaseClassesInDeclaration()}

      ${this.getModsDeclaration()}
    `
  }
}
// 定义一个继承自 Pont.FileStructures 的类 FileStructures
export class FileStructures extends Pont.FileStructures {
  /** 获取 index 内容 */
  getModsDeclaration() {
    // API 的定义声明，这里不需要所以返回空
    return ''
  }

  getFileStructures() {
    return this.getMultipleOriginsFileStructures()
  }

  getDataSourcesTs() {
    const dsNames = this.getMultipleOriginsDataSourceName()
    return `
      ${dsNames
        .map((name) => {
          return `import { defs as ${name}Defs, mods as ${name}Mods } from './${name}';
          `
        })
        .join('\n')}

      export {
        ${dsNames.map((name) => `${name}Defs,\n${name}Mods,`).join('\n')}
      }
    `
  }
}

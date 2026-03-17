import { FormFieldType } from "./props";

/**
 * Processes form fields to handle alias fields, updating the fields, validation schema,
 * and initial values accordingly. It filters out fields without aliases, constructs
 * alias field names, and combines schema and initial values for alias fields.
 *
 * @param fields - Array of form fields to be processed.
 * @param validationSchema - The current validation schema to be updated.
 * @param initialValues - The initial values for the form fields.
 *
 * @returns An object containing:
 *   - `newFields`: An array of updated form fields, including alias fields with constructed names.
 *   - `newValidationSchema`: The updated validation schema with alias-specific validations integrated.
 *   - `newInitialValue`: An object containing the initial values, with alias values resolved and combined.
 */

export const createAliasFields = (
  fields: FormFieldType[],
  validationSchema: any,
  initialValues: any
) => {
  // Early return if no aliases
  const aliases = fields.filter((field) => field.aliases);
  if (!aliases.length) {
    return {
      newFields: fields,
      newValidationSchema: validationSchema,
      newInitialValue: initialValues,
    };
  }

  // Get alias names in one pass
  const aliasesNames = new Set(aliases.map((field) => field.name));

  // Process alias fields in a single pass
  const aliasFields = aliases.flatMap((field) =>
    field.aliases!.aliasesFields.map((alias) => ({
      ...alias,
      name: `${field.name}_${alias.name}`,
      aliasName: alias.name,
      originName: field.name,
    }))
  );

  // Combine schema and initial values processing in one reduce
  const { aliasSchemaShape, aliasInitialValues } = aliasFields.reduce(
    (acc, field) => {
      if (field.validation) {
        acc.aliasSchemaShape[field.name] = field.validation;
      }

      acc.aliasInitialValues[field.name] = field.valueResolver
        ? field.valueResolver(field.aliasName, initialValues[field.originName])
        : "";

      return acc;
    },
    { aliasSchemaShape: {}, aliasInitialValues: {} } as {
      aliasSchemaShape: Record<string, any>;
      aliasInitialValues: Record<string, any>;
    }
  );

  const aliasesMap = aliasFields.reduce(
    (map: Record<string, FormFieldType[]>, aliasField) => {
      if (!map[aliasField.originName]) {
        map[aliasField.originName] = [];
      }
      map[aliasField.originName].push(aliasField);
      return map;
    },
    {}
  );

  // Then process fields - O(n)
  const newFields = fields.reduce((acc, field) => {
    if (field.aliases) {
      const aliases = aliasesMap[field.name] || [];
      acc.push(...aliases);
    } else {
      acc.push(field);
    }
    return acc;
  }, [] as Array<FormFieldType>);

  const newInitialValue = Object.fromEntries(
    Object.entries(initialValues).filter(([key]) => !aliasesNames.has(key))
  );

  return {
    newFields,
    newValidationSchema: validationSchema
      ?.omit([...aliasesNames])
      .shape(aliasSchemaShape),
    newInitialValue: { ...newInitialValue, ...aliasInitialValues },
  };
};

export const handleAliasesValues = (values: any, fields: any) => {
  const aliasesField = fields.filter((field: any) => field.aliases);

  if (!aliasesField.length) return values;
  else {
    let valueEntries = Object.entries(values);
    let processedValues = {};

    aliasesField.forEach((aliasField: any) => {
      const fieldName = aliasField.name;
      const currentAlias = aliasField.aliases;

      const aliasFields = valueEntries
        .filter(([key]) => key.startsWith(`${fieldName}_`))
        .map(([key, value]) => [key.replace(`${fieldName}_`, ""), value]);

      valueEntries = valueEntries.filter(
        ([key]) => !key.startsWith(`${fieldName}_`)
      );

      const newValue = currentAlias.aliasesResolver(
        Object.fromEntries(aliasFields)
      );

      processedValues = { ...processedValues, [fieldName]: newValue };
    });

    return { ...processedValues, ...Object.fromEntries(valueEntries) };
  }
};

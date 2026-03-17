import * as yup from 'yup';
export const ySanitizedString = (schema: yup.StringSchema = yup.string(), message?: string) =>
  // This regex checks for the presence of any string resembling an HTML tag.
  // It looks for a '<' character followed by one or more non-whitespace characters,
  // then potentially attributes, and finally a '>' character.
  // This is a basic check and might not catch all edge cases of malformed HTML,
  // but it's effective for preventing common HTML injection.
  schema.matches(/^[^<>]*$/, message);

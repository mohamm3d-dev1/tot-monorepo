import { IAccordionProps } from "./ComposedAccordion.props";
import { Option1 } from "./Option1";
export const ComposedAccordion = (props: IAccordionProps) => {
  const { option, ...rest } = props;

  return <Option1 {...rest} />;
};

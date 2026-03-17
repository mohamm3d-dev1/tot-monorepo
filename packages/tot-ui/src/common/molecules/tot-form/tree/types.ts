export interface Options {
  value: any;
  label: string;
  children?: Array<Options>;
}
export interface TreeProps {
  name: string;
  isMulti?: boolean;
  options: Array<Options>;
  grouped?: boolean;
  checkAllChild?: boolean;
  view?: 'expanded' | 'collapsed';
  search?: {
    onTreeSearch: (value: string, listData: Array<Options>, currentData: Array<Options>) => Promise<Array<Options>>;
    onTreeReset?: () => Promise<Array<Options>>;
  };
}

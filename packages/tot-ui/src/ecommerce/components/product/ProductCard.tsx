import { optionsRegistry } from './options-registry';
import { IProductprops } from '../interface';

export const ProductCard = (props: IProductprops) => {
  return (
    optionsRegistry(props)
  )
}

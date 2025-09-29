
import { type FC } from 'react'

type ItemProps = {
  title: string;
}

const Item: FC<ItemProps> = ({ title }) => {
  return (
    <div className='p-2.5 border-b border-gray-300'>
      <p>{title}</p>
    </div>
  )
}

export default Item
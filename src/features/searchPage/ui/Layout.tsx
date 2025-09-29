
type Props = {
  searchBar: React.ReactNode;
  children: React.ReactNode;
}

const Layout = ({ searchBar, children }: Props) => {
  return (
    <div className='flex flex-col gap-6 p-8'>
      {searchBar}
      {children}
    </div>
  )
}

export default Layout
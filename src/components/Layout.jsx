import Navbar from './Navbar'

function Layout({ children }){
    return (
        <div className="app-shell">
            <Navbar/>
            <main className="app-main">{children}</main>
        </div>
    )
}

export default Layout;

import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

function Layout() {
    return (
        <div className="page-layout">
            <Header />

            <main className="page-container">
                <Outlet />
            </main>

            <Footer />
        </div>
    )
}

export default Layout
import logo from "@/assets/logo.png";

const Header = () => {
    return (
        <>
            <header className="bg-cf-dark-red fixed w-full z-50">
                <div className="container mx-auto px-4 flex items-center justify-between">
                    <img src={logo} alt="" className="my-4 h-16"/>
                </div>
            </header>
        </>
    )
}

export default Header;
function navbar() {
    return(
        
        <nav style={{display:"flex", gap:"15px"}}>
            <Link to="/">Home</Link>
            <Link to="/profile">Profile</Link>
            <Link to="/about">About</Link>
            <Link to="/service">Service</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/login">Login</Link>
        </nav>
    )
}



export default navbar;
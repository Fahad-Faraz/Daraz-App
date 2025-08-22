
export default function Header() {
    return (
        <header className="daraz-navbar">
            <div className='container'>
        
            <div className="left-navbar">
                <a href="#">SAVE MORE ON APP </a>
                <a href="#">SELL ON DARAZ </a>
                <a href="#">HELP & SUPPORT </a>
                <a href="#">LOG IN </a>
                <a href="#">SIGN UP </a>
                <a href="#">CHANGE LANGUAGE </a>
            </div>
            <div className='main'>
            <div className="logo">
                <img src="https://lzd-img-global.slatic.net/us/domino/3b870cb043c7f8a9741cbf66329e294e.png"></img>

            </div>

            <div className="search-bar">
                <input type="text" placeholder="search in Daraz" />
                <button>🔍</button>
                </div>
                <div className='cart'>
                
                <img src="https://www.freeiconspng.com/uploads/cart-icon-16.png"></img>
            </div>
            </div>
            </div>
        
        </header>
    )
}
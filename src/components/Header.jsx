const Header = () => {
    return (
                <header style={{ backgroundColor: "rgb(255, 145, 0)" }}>
        <div className="collapse text-bg-dark" id="navbarHeader">
            <div className="container">
            <div className="row">
                <div className="col-sm-8 col-md-7 py-4">
                <h4>About</h4>
                <p className="text-body-secondary">
                    Come&amp;Buy is one of the top international online shopping
                    platforms worldwide. When it comes to online shopping in Nigeria,
                    people immediately think of us because we offer varieties of
                    affordable products.{" "}
                    <strong style={{ color: "rgb(255, 145, 0)" }}>Try us today!</strong>
                </p>
                </div>
                <div className="col-sm-4 offset-md-1 py-4">
                <h4>Contact</h4>
                <ul className="list-unstyled">
                    <li>
                    <a href="#" className="text-white">
                        Follow on X
                    </a>
                    </li>
                    <li>
                    <a href="#" className="text-white">
                        Like on Facebook
                    </a>
                    </li>
                    <li>
                    <a href="#" className="text-white">
                        Email us
                    </a>
                    </li>
                </ul>
                </div>
            </div>
            </div>
        </div>
        <div className="navbar shadow-sm">
            <div className="container">
            {" "}
            <a href="#" className="navbar-brand d-flex align-items-center">
                <strong style={{ color: "white" }}>
                COME<span style={{ color: "rgb(255, 232, 22)" }}>&amp;</span>BUY.COM
                </strong>{" "}
            </a>
            <button
                style={{ border: "solid white" }}
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarHeader"
                aria-controls="navbarHeader"
                aria-expanded="false"
                aria-label="Toggle navigation"
            >
                {" "}
                <span className="navbar-toggler-icon" />
            </button>
            </div>
        </div>
        </header>

    )
}

export default Header
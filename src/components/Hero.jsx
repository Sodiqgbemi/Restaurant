const Hero = ({setSearch}) => {
    return (
                <section
        className="py-5 text-center container-fluid"
        style={{
            minHeight: 540,
            backgroundColor: "white",
            backgroundImage: 'url("assets/images/banner-bg02.png")',
            backgroundSize: "cover",
            backgroundPosition: "center",
            position: "relative"
        }}
        >
        <div
            style={{
            backgroundColor: "rgba(0, 0, 0, 0.904)",
            width: "100%",
            height: "100%",
            position: "absolute",
            top: 0,
            left: 0
            }}
        />
        <div className="row py-lg-5 mt-5">
            <div
            className="col-lg-6 col-md-8 mx-auto"
            style={{ color: "white", zIndex: 10 }}
            >
            <h1 className="fw-light" style={{ fontSize: 45 }}>
                Get Affordable Products Now
            </h1>
            <p className="lead text-body-secondary pb-2">
                Your no.1 online store to buy affordable products for all kinds of
                needs. <br /> Get products ranging from cosmetics to grocery.
            </p>
            <input
                style={{
                backgroundColor: "transparent",
                color: "white",
                border: "3px solid rgb(255, 145, 0)"
                }}
                type="search"
                className="form-control rounded-5 ps-4 pt-3 pb-3 mt-4"
                placeholder="Type here to search for products"
                onChange={function(e){
                    setSearch(e.target.value)
                }}
            />
            <p />
            </div>
        </div>
        </section>

    )
}

export default Hero
import Loader from  "./Loader"



const Products = ({products,loading,error}) => {
    
    return (
        
                    <div
                className="album py-5 bg-body-tertiary"
                style={{ backgroundColor: "#212529" }}
                >
                <div className="container">
                    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
                    <div className="col">
                        <h1 className="mb-4 mt-4 pt-3">
                        <span
                            style={{
                            borderTop: "5px solid rgb(255, 145, 0)",
                            color: "whitesmoke"
                            }}
                        >
                            Products List
                        </span>
                        </h1>
                    </div>
                    </div>
                    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
                        {
                                loading && <Loader />

                        }
                        {
                            error == true && 
                            <h1 className="alert alert-danger">Unable to fetch productd cuurently </h1>
                        }
                        {
                            products && products.length > 0 && products.map(function(pro){
                                return(
                                           <div className="col">
                        <div className="card shadow-sm">
                        <img height={225} width="100%" src={pro.thumbnail} />
                        <div className="card-body">
                            <div className="d-flex justify-content-between align-items-center">
                            <h4>{pro.title}</h4>
                            <h5 className="text-body-secondary">{pro.price}</h5>
                            </div>
                            <p className="card-text">
                            {pro.description}
                            </p>
                            <div className="d-flex justify-content-between align-items-center">
                            <div className="btn-group">
                                <button type="button" className="btn btn-sm btn-dark">
                                See Details
                                </button>
                            </div>
                            <small className="border border-tertiary text-secondary py-1 px-3 rounded-5">
                                {pro.category}
                            </small>
                            </div>
                        </div>
                        </div>
                    </div>
                                )
                            })
                        }
                 
                   
                    
              
                    </div>
                </div>
                </div>

    )
}

export default Products
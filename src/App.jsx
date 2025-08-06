
import { useEffect, useState } from "react"
import Header from "./components/Header"
import Hero from "./components/Hero"
import Products from "./components/Products"
import Footer from "./components/Footer"


const App = () => {
 
  const [search, setSearch] = useState("")
  const [products,setProducts] = useState([]);
  const [error,setError] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(function(){  
      fetchProducts()
  },[])

//filter ths product you get by API by what they search for



const filteredProducts = products.filter(function(pro){
  return pro.title.includes(search) || pro.description.includes(search)
})




//logic: a functionn that sends request to the server
const fetchProducts = () => {
    fetch("https://dummyjson.com/products")
  .then(function(response){
    return response.json()
  })
  .then(function(data){
    setProducts(data.products)
    setError(false)
    setLoading(false)
  })
  .catch(function(error){
   setError(true);
   setProducts([])
   setLoading(false)
  })
}

// fetchProducts();


return (
  <>
  <Header/>
  <main>
    <Hero setSearch={setSearch}/>
    <Products products = {filteredProducts } error={error} loading={loading}/>
  </main>
  <Footer/>
  
  </>
)

}

export default App
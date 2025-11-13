import { useState } from "react";
import products from "./products.json";
import categories from "./category.json";

function Products() {
  // products.sort((x,y) => y.price - x.price)
  const [searchBar, setSearchBar] = useState("");
  const [select, setSelect] = useState("All");

  const file = products.filter((item) => {
    const search =
      searchBar === "" ||
      item.name.toLowerCase().includes(searchBar.toLowerCase());
    const selects = select === "All" || item.category === select;
    return search && selects;
  });

  return (
    <>
    <h1 className="text-center mt-0">Products</h1>
      <div className="cantainer">
        
        <div className="row">
          
          <div className="col-10 mt-4">
            <form>
              <input
                className="form-control ms-3 border-dark "
                type="search"
                placeholder="search"
                value={searchBar}
                onChange={(a) => setSearchBar(a.target.value)}
              />
            </form>
          </div>
          <div className="col-2 mt-4">
            <div class="dropdown">
              <button
                class="btn btn-dark dropdown-toggle ms-5"
                type="button"
                data-bs-toggle="dropdown"
              >
                {select}
              </button>
              <ul className="dropdown-menu text-center">
                {categories.map((type, index) => (
                  <li
                    className="dropdown-item"
                    ket={index}
                    onClick={() => setSelect(type)}
                  >
                    {type}
                  </li>
                ))}
              </ul>
              {/* <ul class="dropdown-menu">
                {categories.map((props, index) => (
                <><li>
                  <a class="dropdown-item" href="#">
                    All
                  </a>
                </li>
                <li>
                  <a class="dropdown-item" href="#">
                    T-Shirts
                  </a>
                </li>
                <li>
                  <a class="dropdown-item" href="#">
                    Trousers
                  </a>
                </li>
                <li>
                  <a class="dropdown-item" href="#">
                    Watches
                  </a>
                </li>
                <li>
                  <a class="dropdown-item" href="#">
                    Footwear
                  </a>
                </li>
                <li>
                  <a class="dropdown-item" href="#">
                    Shirts
                  </a>
                </li></>
                ))}
                
              </ul> */}
            </div>
          </div>
        </div>
      </div>
      <div className="container-fluid">
        <div className="row">
          {/* {products.filter((props) => {
              return searchBar == ""
                ? props
                : props.name.toLowerCase().includes(searchBar.toLowerCase());
            }) */}
          {file.map((props) => (
            <>
              <div className=" col-xl-3 col-lg-4 col-md-6 col-sm-6 mt-5">
                <div className="card border border-dark">
                  <img
                    className="card-img-top"
                    src={props.img}
                    style={{ height: "400px" }}
                    alt={props.name || "Product image"}
                  />
                  <div className="card-body">
                    <h1>{props.name}</h1>
                    <h5>{props.price}</h5>
                    <p>{props.category}</p>
                  </div>
                </div>
              </div>
            </>
          ))}
        </div>
      </div>
    </>
  );
}

export default Products;

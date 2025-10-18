import React,{useState} from "react";
import ProductCard from "./ProductCard";
import SearchBox from "./SearchBox";
import Dropdown from "./Dropdown";

const sortList = ["Popularity", "Price Low to High", "Price High to Low"];

export default function ProductListing({products})
{
  const[searchText,setSearchText]=useState("");
  const[selectedSort,setSelectedSort]=useState("Popularity");
  function handleSearchChange(inputSearch)
  {
     setSearchText(inputSearch);
     
  }

  function handleSortChange(sortType)
  {
    setSelectedSort(sortType);
  }

  let FilteredAndSortedProducts=Array.isArray(products)?
  products.filter((product)=>product.name.toLowerCase().includes(searchText.toLocaleLowerCase()) ||
                  product.description.toLowerCase().includes(searchText.toLocaleLowerCase())
  ):[];

  switch(selectedSort)
  {
    case "Price Low to High":
          FilteredAndSortedProducts=FilteredAndSortedProducts.sort((a,b)=> parseFloat(a.price) - parseFloat(b.price));
          break;
        case "Price High to Low":
          FilteredAndSortedProducts=FilteredAndSortedProducts.sort((a,b)=>parseFloat(b.price) - parseFloat(a.price));
          break;
        case "Popularity":
        default:
          FilteredAndSortedProducts=FilteredAndSortedProducts.sort((a,b)=>parseInt(b.popularity) - parseInt(a.popularity));
          break;
          
  }
  
    

    return(
    <div className="max-w-[1152px] mx-auto">
       <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-12">
        <SearchBox
          label="Search"
          placeholder="Search products..."
          value={searchText}
          handleSearch={(value)=>handleSearchChange(value)}
         
        />
        <Dropdown
          label="Sort by"
          options={sortList}
          value={selectedSort}
          handleSort={(value)=>handleSortChange(value)}
          
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-8 gap-x-6 py-12">
        {FilteredAndSortedProducts.length > 0 ? (
          FilteredAndSortedProducts.map((product) => (
            <ProductCard key={product.productId} product={product} />
          ))
        ) : (
          <p className="text-center font-primary font-bold text-lg text-primary">No products found</p>
        )}
      </div>
    </div>  
    );
}
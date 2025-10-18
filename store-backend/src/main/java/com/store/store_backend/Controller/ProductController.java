package com.store.store_backend.Controller;

import com.store.store_backend.DTO.ProductDto;
import com.store.store_backend.Entity.Product;
import com.store.store_backend.Repository.ProductRepository;
import com.store.store_backend.Service.IProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("api/v1/products")
@CrossOrigin(origins = "http://localhost:5173/")
public class ProductController {


    private final IProductService iProductService;

    @Autowired
    public ProductController(IProductService iProductService)
    {
        this.iProductService=iProductService;
    }

    @GetMapping
    public List<ProductDto> getProducts()
    {
        List<ProductDto> productList=iProductService.getProducts();
        return productList;
    }

}

package com.store.store_backend.Service;

import com.store.store_backend.DTO.ProductDto;
import com.store.store_backend.Entity.Product;

import java.util.List;

public interface IProductService {
    List<ProductDto> getProducts();
}

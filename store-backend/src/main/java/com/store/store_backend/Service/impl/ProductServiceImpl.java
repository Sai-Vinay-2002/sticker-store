package com.store.store_backend.Service.impl;

import com.store.store_backend.DTO.ProductDto;
import com.store.store_backend.Entity.Product;
import com.store.store_backend.Repository.ProductRepository;
import com.store.store_backend.Service.IProductService;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProductServiceImpl implements IProductService {

    private final ProductRepository productRepository;

    public ProductServiceImpl(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    @Override
    public List<ProductDto> getProducts() {
        return productRepository.findAll().stream()
                .map(this::transformtoDto).collect(Collectors.toList());
    }

    private ProductDto transformtoDto(Product product)
    {
           ProductDto productDto=new ProductDto();
        BeanUtils.copyProperties(product,productDto);
        productDto.setProductId(product.getId());
        return productDto;
    }
}

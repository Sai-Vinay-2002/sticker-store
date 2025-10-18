package com.store.store_backend.Config;




import com.store.store_backend.Entity.Product;
import com.store.store_backend.Repository.ProductRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

@Component
public class DatabaseLoader implements CommandLineRunner {

    private final ProductRepository productRepository;

    @Autowired
    public DatabaseLoader(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    @Override
    public void run(String... args) throws Exception {

        if (productRepository.count() == 0) {
            System.out.println("Seeding database with initial products...");
            loadProductData();
        } else {
            System.out.println("Database already contains data. Skipping seed.");
        }
    }


    private void loadProductData() {
        Product p1 = createProduct("Developer", "Code Wizard!", "5.00", 85, "/stickers/developer.png");
        Product p2 = createProduct("Break", "Hey, lets take a breather and start fresh on the next line", "4.50", 40, "/stickers/break.png");
        Product p3 = createProduct("Not a bug", "It's a surprise functionality.", "6.00", 98, "/stickers/itsnotabug.png");
        Product p4 = createProduct("Devster", "They exist!", "5.00", 72, "/stickers/EatSleepCode.png");
        Product p5 = createProduct("CodeSmasher", "Fearless developer!", "7.50", 88, "/stickers/BreakingCode.png");
        Product p6 = createProduct("CodeMate", "Without you, I'm incomplete!", "2.00", 79, "/stickers/youaremycss.png");
        Product p7 = createProduct("Mbappé", "Phenomenal!", "8.00", 55, "/stickers/Mbappe.png");
        Product p8 = createProduct("AstroChill", "Cool for gravity!", "3.00", 52, "/stickers/CoolAstraunaut.png");
        Product p9 = createProduct("Ronaldo", "Legendary!", "8.00", 100, "/stickers/ronaldo.png");
        Product p10 = createProduct("My Driving Scares Me Too", "They exist!", "5.00", 65, "/stickers/MyDrivingScaresMeToo.png");
        Product p11 = createProduct("Three headed dragon symbol", "Targaryen dynasty strength", "9.00", 98, "/stickers/HouseOfTheDragonSymbol.png");
        Product p12 = createProduct("Squid Game", "Let's play", "5.00", 70, "/stickers/SquidGame.png");
        Product p13 = createProduct("Shin-Chan", "Mischievous!", "5.00", 70, "/stickers/Shinchan.png");
        Product p14 = createProduct("Game over", "Game over!", "5.00", 50, "/stickers/GameOver.png");
        Product p15 = createProduct("Messi", "Magical!", "10.00", 99, "/stickers/Messi.png");
        Product p16 = createProduct("Virat Kohli", "King", "9.00", 99, "/stickers/Virat.png");
        Product p17 = createProduct("Lazy Cat", "Not Today", "6.00", 60, "/stickers/LazyCat.png");
        Product p18 = createProduct("Busy Brain", "Overthinker!", "4.00", 50, "/stickers/OverThinker.png");
        Product p19 = createProduct("Naruto", "Ninja!", "6.00", 60, "/stickers/Naruto.png");
        Product p20 = createProduct("Goku", "Warrior!", "6.00", 60, "/stickers/Goku.png");
        Product p21 = createProduct("I am okay", "Persistent!", "6.00", 60, "/stickers/IamOkay.png");
        Product p22 = createProduct("Boo", "Disapproval!", "6.00", 60, "/stickers/Boo.png");
        Product p23 = createProduct("EW feeling", "Disgust!", "6.00", 60, "/stickers/EwFeelings.png");
        Product p24 = createProduct("Be wild", "Unleashed!", "6.00", 60, "/stickers/BeWild.png");
        Product p25 = createProduct("SummerCat", "Heatwave Whiskers", "6.00", 60, "/stickers/AestheticSummerCat.png");
        Product p26 = createProduct("Savageness", "Your opinion means nothing", "6.00", 60, "/stickers/YourOpinonMeansNothing.png");
        Product p27 = createProduct("Awkweird", "Awkward and Weird", "6.00", 60, "/stickers/SociallyAwkward.png");
        Product p28 = createProduct("Blue Butterfly", "Gracewing", "6.00", 60, "/stickers/Butterfly.png");
        Product p29 = createProduct("NoHesitation", "Always ready to take charge!", "6.00", 60, "/stickers/IWon_tHesitateSticker.png");
        Product p30 = createProduct("Wardgaze", "Protective power of the evil eye", "6.00", 60, "/stickers/EvilEye.png");


        productRepository.saveAll(List.of(
                p1, p2, p3, p4, p5, p6, p7, p8, p9, p10,
                p11, p12, p13, p14, p15, p16, p17, p18, p19, p20,
                p21, p22, p23, p24, p25, p26, p27, p28, p29, p30
        ));
    }


    private Product createProduct(String name, String description, String price, int popularity, String imageUrl) {
        Product product = new Product();
        product.setName(name);
        product.setDescription(description);
        product.setPrice(new BigDecimal(price));
        product.setPopularity(popularity);
        product.setImageUrl(imageUrl);
        product.setCreatedAt(Instant.now());
        product.setCreatedBy("admin");
        return product;
    }
}
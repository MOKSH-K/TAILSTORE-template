// ==========================================
// TAILSTORE - HOMEPAGE JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // ------------------------------------------
    // 1. CART
    // ------------------------------------------

    let cart = JSON.parse(localStorage.getItem("tailstoreCart")) || [];

    const cartLinks = document.querySelectorAll(".cart");

    function updateCartCount() {
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

        cartLinks.forEach(cartIcon => {
            cartIcon.title = `Cart (${totalItems} items)`;
        });
    }

    function saveCart() {
        localStorage.setItem("tailstoreCart", JSON.stringify(cart));
        updateCartCount();
    }

    function addToCart(name, category) {

        const existingProduct = cart.find(item => item.name === name);

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                name: name,
                category: category,
                quantity: 1
            });
        }

        saveCart();

        alert(`${name} has been added to your cart!`);
    }


    // ------------------------------------------
    // 2. ADD TO CART BUTTONS
    // ------------------------------------------

    const cartButtons = document.querySelectorAll(".cartbut");

    cartButtons.forEach(button => {

        button.addEventListener("click", () => {

            const productCard = button.closest("th");

            if (!productCard) return;

            const productNameElement = productCard.querySelector("h3");

            const categoryElement = productCard.querySelector("p");

            const productName =
                productNameElement
                    ? productNameElement.textContent.trim()
                    : "Product";

            const category =
                categoryElement
                    ? categoryElement.textContent.trim()
                    : "Fashion";

            addToCart(productName, category);

            // Change button temporarily
            const originalText = button.textContent;

            button.textContent = "Added ✓";
            button.disabled = true;

            setTimeout(() => {
                button.textContent = originalText;
                button.disabled = false;
            }, 1500);
        });

    });


    // ------------------------------------------
    // 3. CART ICON
    // ------------------------------------------

    cartLinks.forEach(cartIcon => {

        cartIcon.closest("a")?.addEventListener("click", (event) => {

            event.preventDefault();

            if (cart.length === 0) {
                alert("Your cart is empty.");
                return;
            }

            let cartMessage = "YOUR CART\n\n";

            cart.forEach((item, index) => {
                cartMessage +=
                    `${index + 1}. ${item.name} × ${item.quantity}\n`;
            });

            const totalItems =
                cart.reduce((total, item) => total + item.quantity, 0);

            cartMessage += `\nTotal items: ${totalItems}`;

            alert(cartMessage);
        });

    });


    // ------------------------------------------
    // 4. SEARCH BUTTON
    // ------------------------------------------

    const searchButton = document.querySelector(".searchbar");

    if (searchButton) {

        searchButton.addEventListener("click", (event) => {

            event.preventDefault();

            const searchTerm = prompt(
                "What are you looking for?",
                ""
            );

            if (!searchTerm) return;

            const products =
                document.querySelectorAll(".cartbut");

            let found = false;

            products.forEach(button => {

                const productCard = button.closest("th");

                if (!productCard) return;

                const productText =
                    productCard.textContent.toLowerCase();

                if (productText.includes(searchTerm.toLowerCase())) {

                    productCard.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });

                    found = true;
                }

            });

            if (!found) {
                alert(`No products found for "${searchTerm}".`);
            }
        });

    }


    // ------------------------------------------
    // 5. MAIN "SHOP NOW" BUTTON
    // ------------------------------------------

    const mainShopButton = document.querySelector(".click");

    if (mainShopButton) {

        mainShopButton.addEventListener("click", () => {

            const popularProducts =
                document.querySelector(".popular");

            if (popularProducts) {

                popularProducts.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    }


    // ------------------------------------------
    // 6. MEN / WOMEN / ACCESSORIES BUTTONS
    // ------------------------------------------

    const categoryButtons =
        document.querySelectorAll(".newbut");

    categoryButtons.forEach(button => {

        button.addEventListener("click", () => {

            const categoryBox = button.closest("th");

            if (!categoryBox) return;

            const categoryName =
                categoryBox.querySelector("h2")?.textContent
                    .trim()
                    .toLowerCase();

            if (!categoryName) return;

            const productButtons =
                document.querySelectorAll(".cartbut");

            let found = false;

            productButtons.forEach(productButton => {

                const productCard =
                    productButton.closest("th");

                if (!productCard) return;

                const productCategory =
                    productCard.querySelector("p")
                        ?.textContent
                        .toLowerCase();

                if (
                    productCategory &&
                    productCategory.includes(categoryName)
                ) {

                    productCard.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });

                    productCard.style.transform = "scale(1.03)";

                    setTimeout(() => {
                        productCard.style.transform = "";
                    }, 800);

                    found = true;
                }

            });

            if (!found) {
                alert(`No ${categoryName} products found.`);
            }

        });

    });


    // ------------------------------------------
    // 7. SHOP / NEW ARRIVALS / SALE
    // ------------------------------------------

    const shopButtons =
        document.querySelectorAll(".shoping");

    shopButtons.forEach(button => {

        button.addEventListener("click", () => {

            const buttonText =
                button.textContent.trim().toLowerCase();

            if (buttonText === "shop now") {

                document.querySelector(".popular")
                    ?.scrollIntoView({
                        behavior: "smooth"
                    });

            }

            else if (buttonText.includes("new")) {

                document.querySelector(".products")
                    ?.scrollIntoView({
                        behavior: "smooth"
                    });

            }

            else if (buttonText === "sale") {

                alert(
                    "🔥 SALE\n\n" +
                    "Check out our latest products and special offers!"
                );

            }

        });

    });


    // ------------------------------------------
    // 8. REGISTER BUTTON
    // ------------------------------------------

    const registerButton =
        document.querySelector(".regbutton");

    if (registerButton) {

        registerButton.addEventListener("click", (event) => {

            event.preventDefault();

            const name =
                prompt("Enter your name:");

            if (!name) return;

            const email =
                prompt("Enter your email:");

            if (!email) return;

            alert(
                `Welcome to Tailstore, ${name}!\n\n` +
                `Registration successful.`
            );

        });

    }


    // ------------------------------------------
    // 9. LOGIN BUTTON
    // ------------------------------------------

    const loginButton =
        document.querySelector(".logbutton");

    if (loginButton) {

        loginButton.addEventListener("click", (event) => {

            event.preventDefault();

            const email =
                prompt("Enter your email:");

            if (!email) return;

            const password =
                prompt("Enter your password:");

            if (!password) return;

            alert(
                "Login successful!\n\n" +
                `Welcome back!`
            );

        });

    }


    // ------------------------------------------
    // 10. PRODUCT NAMES
    // ------------------------------------------

    const productLinks =
        document.querySelectorAll(".sum");

    productLinks.forEach(link => {

        link.addEventListener("click", (event) => {

            event.preventDefault();

            const productName =
                link.textContent.trim();

            alert(
                `PRODUCT\n\n` +
                `${productName}\n\n` +
                `Click "Add to Cart" to purchase this item.`
            );

        });

    });


    // ------------------------------------------
    // 11. ALL PRODUCT TITLE LINKS
    // ------------------------------------------

    const allProductTitles =
        document.querySelectorAll(
            ".popular h3 a, .products h3 a"
        );

    allProductTitles.forEach(link => {

        link.addEventListener("click", (event) => {

            event.preventDefault();

            const productName =
                link.textContent.trim();

            alert(
                `You selected:\n\n${productName}`
            );

        });

    });


    // ------------------------------------------
    // 12. NAVIGATION LINKS
    // ------------------------------------------

    const navigationLinks =
        document.querySelectorAll(
            ".home, .fonts"
        );

    navigationLinks.forEach(link => {

        link.addEventListener("click", (event) => {

            event.preventDefault();

            const text =
                link.textContent.trim().toLowerCase();

            if (text === "home") {

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

            }

            else if (text === "men") {

                showCategory("men");

            }

            else if (text === "women") {

                showCategory("women");

            }

            else if (text === "shop") {

                document.querySelector(".popular")
                    ?.scrollIntoView({
                        behavior: "smooth"
                    });

            }

            else if (text === "checkout") {

                if (cart.length === 0) {
                    alert("Your cart is empty.");
                } else {
                    alert("Proceeding to checkout...");
                }

            }

        });

    });


    // ------------------------------------------
    // 13. CATEGORY FUNCTION
    // ------------------------------------------

    function showCategory(category) {

        const products =
            document.querySelectorAll(".cartbut");

        let found = false;

        products.forEach(button => {

            const card =
                button.closest("th");

            if (!card) return;

            const categoryText =
                card.querySelector("p")
                    ?.textContent
                    .toLowerCase();

            if (
                categoryText &&
                categoryText.includes(category)
            ) {

                card.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

                card.style.transform = "scale(1.05)";

                setTimeout(() => {
                    card.style.transform = "";
                }, 800);

                found = true;
            }

        });

        if (!found) {
            alert(`No ${category} products available.`);
        }

    }


    // ------------------------------------------
    // 14. FOOTER LINKS
    // ------------------------------------------

    const footerLinks =
        document.querySelectorAll(".naya");

    footerLinks.forEach(link => {

        link.addEventListener("click", (event) => {

            event.preventDefault();

            const text =
                link.textContent.trim();

            const lowerText =
                text.toLowerCase();

            if (lowerText === "shop") {

                document.querySelector(".popular")
                    ?.scrollIntoView({
                        behavior: "smooth"
                    });

            }

            else if (lowerText === "women") {

                showCategory("women");

            }

            else if (lowerText === "men") {

                showCategory("men");

            }

            else if (lowerText === "cart") {

                if (cart.length === 0) {
                    alert("Your cart is empty.");
                } else {
                    alert(
                        `You have ${
                            cart.reduce(
                                (sum, item) =>
                                    sum + item.quantity,
                                0
                            )
                        } item(s) in your cart.`
                    );
                }

            }

            else if (lowerText === "registration") {

                registerButton?.click();

            }

            else if (lowerText === "login") {

                loginButton?.click();

            }

            else if (
                ["shoes", "accessories", "product"]
                    .includes(lowerText)
            ) {

                alert(`${text} section selected.`);

            }

            else {

                alert(`${text} link clicked.`);

            }

        });

    });


    // ------------------------------------------
    // 15. SOCIAL MEDIA LINKS
    // ------------------------------------------

    const socialLinks =
        document.querySelectorAll(".naya");

    socialLinks.forEach(link => {

        const text =
            link.textContent.trim().toLowerCase();

        if (
            ["facebook", "twitter", "instagram",
             "pinterest", "youtube"].includes(text)
        ) {

            link.addEventListener("click", (event) => {

                event.preventDefault();

                alert(
                    `You clicked our ${text} page.\n\n` +
                    `Social media integration can be connected here.`
                );

            });

        }

    });


    // ------------------------------------------
    // 16. PRIVACY / TERMS / FAQ
    // ------------------------------------------

    const policyLinks =
        document.querySelectorAll(".policy");

    policyLinks.forEach(link => {

        link.addEventListener("click", (event) => {

            event.preventDefault();

            const text =
                link.textContent.trim();

            if (text === "FAQ") {

                alert(
                    "FREQUENTLY ASKED QUESTIONS\n\n" +
                    "Q: How can I add products to my cart?\n" +
                    "A: Click the Add to Cart button.\n\n" +
                    "Q: Can I remove products?\n" +
                    "A: Cart management can be added to the checkout page."
                );

            }

            else if (text === "Privacy Policy") {

                alert(
                    "Privacy Policy\n\n" +
                    "Your personal information is kept private."
                );

            }

            else if (text === "Terms of Service") {

                alert(
                    "Terms of Service\n\n" +
                    "By using Tailstore, you agree to our terms."
                );

            }

        });

    });


    // ------------------------------------------
    // 17. LOGO
    // ------------------------------------------

    const logo =
        document.querySelector(".logo");

    if (logo) {

        logo.closest("a")?.addEventListener(
            "click",
            (event) => {

                event.preventDefault();

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

            }
        );

    }


    // ------------------------------------------
    // 18. INITIALIZE CART
    // ------------------------------------------

    updateCartCount();


    // ------------------------------------------
    // 19. CONSOLE MESSAGE
    // ------------------------------------------

    console.log(
        "Tailstore JavaScript loaded successfully!"
    );

});
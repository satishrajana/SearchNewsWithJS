const apikey = "your api key";
const blogContainer = document.getElementById("blog-container");

const searchField = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");

function isImageUrlNull(url) {
    return !url || url.trim() === "";
}

async function fetchRandomNews() {
    try {
        const apiUrl = `https://newsapi.org/v2/top-headlines?country=us&pageSize=10&apiKey=${apikey}`
        const response = await fetch(apiUrl);
        const data = await response.json();
        return data.articles;
        //console.log(data)

    } catch (error) {
        console.error("Error fetching random news articles", error);
        return [];
    }
}

searchButton.addEventListener("click", async () => {
    const query = searchField.value.trim();
    if (query !== "") {
        try {
            const articles = await fetchNewsQuery(query);
            displayBlogs(articles);
        } catch (error) {
            console.log("Error fetching requested News", error);
        }
    }
})

async function fetchNewsQuery(query) {
    try {
        const apiUrl = `https://newsapi.org/v2/everything?q=${query}&pageSize=20&apiKey=${apikey}`
        const response = await fetch(apiUrl);
        const data = await response.json();
        return data.articles;
    } catch (error) {
        console.error("Error fetching random news articles", error);
        return [];
    }
}

function displayBlogs(articles) {
    blogContainer.innerHTML = ""
    articles.forEach((article) => {
        if (!isImageUrlNull(article.urlToImage)) {
            const blogCard = document.createElement("div")
            blogCard.classList.add("blog-card")
            const img = document.createElement("img")
            img.src = article.urlToImage
            img.alt = article.title

            const title = document.createElement("h2");
            const truncatedTitle =
                article.title.length > 30
                    ? article.title.slice(0, 30) + "...."
                    : article.title;
            title.textContent = truncatedTitle;

            const description = document.createElement("p");
            if (article.description !== "") {
                const truncatedDes =
                    article.description.length > 100
                        ? article.description.slice(0, 100) + "...."
                        : article.description;
                description.textContent = truncatedDes;
                description.textContent = article.description;
            }
            else {
                description.textContent = article.description;
            }

            //console.log(article.description)
            blogCard.appendChild(img);
            blogCard.appendChild(title);
            blogCard.appendChild(description);
            blogCard.addEventListener('click', () => {
                window.open(article.url, "_blank")
            });

            blogContainer.appendChild(blogCard);
        }
    });
}

(async () => {
    try {
        const articles = await fetchRandomNews();
        displayBlogs(articles);
    } catch (error) {
        console.error("Error fetching random news articles", error);
    }
})();

import natural from "natural";

const TfIdf = natural.TfIdf;
const tokenizer = new natural.WordTokenizer();

export function getSimilarProducts(targetProduct, allProducts, limit = 4) {
    const tfidf = new TfIdf();

    // 1. Add documents to TF-IDF
    // We combine key fields to create a "content string" for each product
    const documents = allProducts.map((p) => {
        const content = `${p.name} ${p.description} ${p.brand} ${p.category?.name || ""}`;
        tfidf.addDocument(content);
        return { id: p._id.toString(), content };
    });

    // 2. Find index of target product
    const targetId = targetProduct._id.toString();
    const targetIndex = documents.findIndex((doc) => doc.id === targetId);

    // if (targetIndex === -1) return []; // Removed to support 'virtual' targets (User Profiles)

    // 3. Calculate similarities
    // We treat the target product's content as a query and score all other documents against it.

    const otherProducts = allProducts.filter(p => p._id.toString() !== targetId);
    const newTfIdf = new TfIdf();

    otherProducts.forEach(p => {
        const content = `${p.name} ${p.description} ${p.brand} ${p.category?.name || ""}`;
        newTfIdf.addDocument(content);
    });

    const targetContent = `${targetProduct.name} ${targetProduct.description} ${targetProduct.brand} ${targetProduct.category?.name || ""}`;

    // Get scores for the target content against all other docs
    // tfidf.tfidfs returns an array of numbers (scores) for each document
    const scores = newTfIdf.tfidfs(targetContent);

    const scoredProducts = otherProducts.map((p, index) => ({
        product: p,
        score: scores[index]
    }));

    // 4. Sort and Limit
    scoredProducts.sort((a, b) => b.score - a.score);

    return scoredProducts.slice(0, limit).map(item => item.product);
}

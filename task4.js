function sumByCategory(items) {
    const result = items.reduce((acc, { category, value }) => {
        acc[category] = (acc[category] || 0) + value;
        return acc;
    }, {});

    console.log(result);
    return result;
}


sumByCategory([
    { category: "food", value: 10 },
    { category: "food", value: 5 },
    { category: "it", value: 100 },
    { category: "it", value: 50 },
    { category: "books", value: 20 },
]);

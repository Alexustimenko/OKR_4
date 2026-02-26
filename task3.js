function citiesToLine(countries) {
    const result = Object.values(countries).flat().join(", ");
    console.log(result);
    return result;
}


citiesToLine({
    Belarus: ["Minsk", "Brest"],
    Poland: ["Warsaw", "Gdansk"],
    Germany: ["Berlin"]
});

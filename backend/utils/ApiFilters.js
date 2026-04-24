class ApiFilters {
  constructor(query, queryStr) {
    this.query = query;
    this.queryStr = queryStr;
  }

  search() {
    console.log("keyword", this.queryStr?.keyword);
    const keyword = this.queryStr?.keyword
      ? {
          name: {
            $regex: this.queryStr?.keyword,
            $options: "i",
          },
        }
      : {};
    this.query = this.query.find({ ...keyword });
    return this;
  }

  prodFilters() {
    const queryCopy = { ...this.queryStr };

    const fieldsToRemove = ["keyword", "page", "limit"];
    fieldsToRemove.forEach((el) => delete queryCopy[el]);

    const parsed = {};

    Object.keys(queryCopy).forEach((key) => {
      const match = key.match(/(\w+)\[(\$?\w+)\]/);

      if (match) {
        const field = match[1];
        const operator = match[2];

        if (!parsed[field]) parsed[field] = {};

        parsed[field][operator] = Number(queryCopy[key]);
      } else {
        parsed[key] = queryCopy[key];
      }
    });

    this.query = this.query.find(parsed);

    return this;
  }

  pagination(resPerPage) {
    const currnetPage = Number(this.queryStr?.page) || 1;
    const skip = resPerPage * (currnetPage - 1);

    this.query = this.query.limit(resPerPage).skip(skip);
    return this;
  }
}

export default ApiFilters;

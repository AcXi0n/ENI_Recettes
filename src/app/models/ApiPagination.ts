export interface ApiPagination<T>{
  count: number;
  next: string;
  previous: string;
  results: T;
}

// "count": 7997,
//   "next": "http://127.0.0.1:8000/api/recipes/?page=2",
//   "previous": null,
//   "results": [



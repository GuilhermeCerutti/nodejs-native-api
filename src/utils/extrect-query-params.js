//EXEMPLO -> 'search=Diego', 'page=2' 
// ['search', 'Diego']
// ['page', '2']


export function extrectQueryParams(query) {
  //.split()-> para ser transformado em um Array e o .reduce() percorre o Arrey e transforma ele em putra coisa quaisquer
  //nesse caso um novo object 
  return query.substr(1).split('&').reduce((queryParams, param) => {  
    const [key, value] = param.split('=')

    queryParams [key] = value

    return queryParams
  }, {}) 
}
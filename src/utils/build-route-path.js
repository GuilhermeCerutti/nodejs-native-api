// /useres/:id
// regex é uma expressão regular e expressão regular é uma forma de nós encontrarmos textos que seguem um formato especifico dentro de um txto que é muito maior
export function buildRoutePath(path) {
  const routeParametersRegex = /:([a-zA-Z]+)/g
  const pathWithParams = path.replaceAll(routeParametersRegex, '(?<$1>[a-z0-9\-_]+)')

  const pathRegex = new RegExp(`^${pathWithParams}\/?(?<query>\\?(.*))?$`)

  return pathRegex
}
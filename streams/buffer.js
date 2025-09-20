/**
 * é uma representação de um espaço na moemória do pc, 
 * usado pra transitar dados de uma forma mt rapida.
 * ----------------------------------------------------------
 * são armazenados para logo serem trados e logo serem
 * excluidos.(muito performatico) -> guarda de forma binária 
 */

const buf = Buffer.from("hello")

console.log(buf.toJSON())
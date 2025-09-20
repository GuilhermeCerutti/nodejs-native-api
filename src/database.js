// { useres = [...]} um objeto com um array de todos os useres 

import fs from 'node:fs/promises'

const databasePath = new URL('../../db.json', import.meta.url)

export class Database{
  #database = {}

  constructor() {
    fs.readFile(databasePath, 'utf8')
      .then(data => {
        this.#database = JSON.parse(data)
      }).catch( () => {
        this.#persist() // -> quando n existir o arquivo db.json ele vai cair nesse cat e criar ele mesmo que vazio 
      })
      
  }

  #persist(){
    fs.writeFile(databasePath, JSON.stringify(this.#database)) // -> transforma nosso db em uma estrutura JSON
  }

  //{ neme: "Diego", email: "Diego@gmail.com" }
  // Object.entries -> [['name', 'Diego'],  ['email', 'Diego@gmail.com']]

  select(table, search){
    let data = this.#database[table] ?? []

    if(search){
      data = data.filter(row => {
        return Object.entries(search).some(([key, value])=>{
          return row[key].toLowerCase().includes(value.toLowerCase())
        })
      })
    }

    return data
  }

  insert(table, data){
    if(Array.isArray(this.#database[table])){
      this.#database[table].push(data)
    }else{
      this.#database[table] = [data]
    }
    this.#persist();

      return data;
  }

  update(table, id, data){
    const rowIndex = this.#database[table].findIndex(row => row.id === id)

    if(rowIndex > -1 ) {
      this.#database[table][rowIndex] = { id, ...data }
      this.#persist()
    }
  }

  delete(table, id){
    const rowIndex = this.#database[table].findIndex(row => row.id === id)
    
    if(rowIndex > -1){
      this.#database[table].splice(rowIndex, 1)
      this.#persist()
    }
  }
  
}
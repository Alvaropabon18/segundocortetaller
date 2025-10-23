import { Injectable } from '@nestjs/common'; 
import { Naipemagia } from './naipes.model'; 
import { Tipo } from './naipes.model';

@Injectable()
export class NaipesService {
    cartas: Naipemagia[] = [{
       id: 1, 
       nombre: "caballero de luz", 
       tipo: Tipo.luz,
       nivel_poder:  50000, 
       ciudad_origen: "el dificil", 
       imagen: "https://i.redd.it/216mgm8t17yb1.jpg",
    }, 
    {
      id: 2, 
       nombre: "EL SUPERKIKE", 
       tipo: Tipo.agua,
       nivel_poder:  40000, 
       ciudad_origen: "plato magdalena", 
       imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQa4aFQYcDtzuM_f9VpPDBKp72YpLNk1DyT3A&s",
    }, 
    {
      id: 3, 
       nombre: "El SAYAFASE3", 
       tipo: Tipo.luz,
       nivel_poder:  310000, 
       ciudad_origen: "GUACOCHE", 
       imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwKc6yrOezfq_5_7HYtHCQfaliqnzefZ2fYg&s",
    }, 
    {
      id: 4, 
       nombre: "LA CELOSA", 
       tipo: Tipo.aire,
       nivel_poder:  560000, 
       ciudad_origen: "CHOLÓN", 
       imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWV3TzFZz1hIQPBT1XaQNqJCcpWOh64v7Yqw&s",
    },  
    {
      id: 5, 
       nombre: "RAY Y ALONDRA", 
       tipo: Tipo.fuego,
       nivel_poder:  960000, 
       ciudad_origen: "DE PR PUÑETA", 
       imagen: "https://i.pinimg.com/736x/6f/00/a8/6f00a8c291c7898d5c73d85db02e7175.jpg",
    }
 ]; 
  getNaipes(): Naipemagia [] {
    return this.cartas; 
  } 
  getcartasByTipo(tipo: Tipo): Naipemagia[] { 
    const cartasFiltradas = this.cartas.filter((cartas) => cartas.tipo === tipo)
     return cartasFiltradas;
  }
}

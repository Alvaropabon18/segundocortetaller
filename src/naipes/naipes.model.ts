export enum Tipo {
 aire = "aire", 
 agua = "agua", 
 fuego = "fuego", 
 luz = "luz" 

}

export interface Naipemagia {
 nombre: string; 
 id: number;
 tipo: Tipo; 
 nivel_poder: number; 
 ciudad_origen: string; 
 imagen: string;
}
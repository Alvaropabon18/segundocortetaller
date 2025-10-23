export interface Equipos {
    id: number;
    pais: string;
    confederacion: string;
    veces_campeon: number;
    escudo: string;
    jugadores: number[];
}
export interface Jugadores {
    id: number;
    nombre: string;
    edad: number;
    equipo: number;
    link_jugador: string;
    dribling: number;
    velocidad: number;
    regate: number;
}
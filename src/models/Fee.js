import { Movement } from './Movement';

export class Fee extends Movement {
    constructor(data) {
        super(data);
    }

    getNetAmount() {
        // Requisito: netAmount negativo del amount
        return -Math.abs(this.amount);
    }

    getColor() {
        return '#9ca3af'; // Un color gris o distintivo para comisiones
    }

    getIcon() {
        return 'qa'; // Un ícono distintivo, o 'Tx'
    }

    getTypeName() {
        return 'Comisión';
    }
}
import { Deposit } from './Deposit';
import { Withdrawal } from './Withdrawal';
import { Transfer } from './Transfer';
import { Payment } from './Payment';
import { Fee } from './Fee';

export class MovementFactory {
    // Mapa de estrategias de creación
    static movementTypes = {
        'deposit': Deposit,
        'withdrawal': Withdrawal,
        'transfer': Transfer,
        'payment': Payment,
        'fee': Fee // Nuevo tipo registrado aquí, recien creado
    };

    static create(data) {
        const MovementClass = this.movementTypes[data.type];

        if (!MovementClass) {
            throw new Error(`Tipo de movimiento no soportado: ${data.type}`);
        }

        return new MovementClass(data);
    }
}
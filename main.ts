/**
 * Extensión para DFRobot GamePad V3.0 (SKU: DFR0536)
 */
//% weight=100 color=#e65100 icon="\uf11b" block="GamePad V3"
namespace gamepadV3 {

    export enum Boton {
        //% block="C (P13)"
        C = DigitalPin.P13,
        //% block="D (P14)"
        D = DigitalPin.P14,
        //% block="E (P15)"
        E = DigitalPin.P15,
        //% block="F (P16)"
        F = DigitalPin.P16,
        //% block="Z (Joystick P8)"
        Z = DigitalPin.P8
    }

    export enum EjeJoystick {
        //% block="X (P1)"
        X = AnalogPin.P1,
        //% block="Y (P2)"
        Y = AnalogPin.P2
    }

    export enum DireccionJoystick {
        //% block="Arriba"
        Arriba,
        //% block="Abajo"
        Abajo,
        //% block="Izquierda"
        Izquierda,
        //% block="Derecha"
        Derecha,
        //% block="Centro"
        Centro
    }

    export enum Estado {
        //% block="Encender"
        Encender = 0,
        //% block="Apagar"
        Apagar = 1
    }

    let inicializado = false;

    function inicializarPines(): void {
        if (inicializado) return;
        pins.setPull(DigitalPin.P8, PinPullMode.PullUp);
        pins.setPull(DigitalPin.P13, PinPullMode.PullUp);
        pins.setPull(DigitalPin.P14, PinPullMode.PullUp);
        pins.setPull(DigitalPin.P15, PinPullMode.PullUp);
        pins.setPull(DigitalPin.P16, PinPullMode.PullUp);
        // Apagar motor de vibración y LED al inicio (lógica activa en bajo)
        pins.digitalWritePin(DigitalPin.P12, 1);
        inicializado = true;
    }

    /**
     * Comprueba si un botón del GamePad está presionado.
     */
    //% block="botón %boton presionado"
    //% weight=90
    export function botonPresionado(boton: Boton): boolean {
        inicializarPines();
        return pins.digitalReadPin(<DigitalPin><number>boton) == 0;
    }

    /**
     * Ejecuta código cuando se presiona un botón del GamePad.
     */
    //% block="al presionar botón %boton"
    //% weight=85
    export function alPresionarBoton(boton: Boton, body: () => void): void {
        inicializarPines();
        pins.onPulsed(<DigitalPin><number>boton, PulseValue.Low, body);
    }

    /**
     * Lee el valor analógico del eje X o Y del joystick (0 a 1023).
     */
    //% block="leer joystick eje %eje"
    //% weight=80
    export function leerJoystick(eje: EjeJoystick): number {
        return pins.analogReadPin(<AnalogPin><number>eje);
    }

    /**
     * Comprueba si el joystick apunta en una dirección específica.
     * Usa una zona muerta central entre 450 y 550.
     */
    //% block="joystick en dirección %dir"
    //% weight=75
    export function joystickEnDireccion(dir: DireccionJoystick): boolean {
        const x = pins.analogReadPin(AnalogPin.P1);
        const y = pins.analogReadPin(AnalogPin.P2);

        switch (dir) {
            case DireccionJoystick.Arriba:
                return y > 550 && x >= 400 && x <= 600;
            case DireccionJoystick.Abajo:
                return y < 450 && x >= 400 && x <= 600;
            case DireccionJoystick.Izquierda:
                return x < 450 && y >= 400 && y <= 600;
            case DireccionJoystick.Derecha:
                return x > 550 && y >= 400 && y <= 600;
            case DireccionJoystick.Centro:
                return x >= 450 && x <= 550 && y >= 450 && y <= 550;
            default:
                return false;
        }
    }

    /**
     * Enciende o apaga el motor de vibración y el LED integrado (P12).
     */
    //% block="vibrador y LED %estado"
    //% weight=60
    export function controlarVibrador(estado: Estado): void {
        inicializarPines();
        pins.digitalWritePin(DigitalPin.P12, estado);
    }

    /**
     * Hace vibrar el GamePad durante un tiempo determinado en milisegundos.
     */
    //% block="vibrar durante %ms ms"
    //% ms.defl=200
    //% weight=55
    export function vibrar(ms: number): void {
        inicializarPines();
        pins.digitalWritePin(DigitalPin.P12, 0);
        basic.pause(ms);
        pins.digitalWritePin(DigitalPin.P12, 1);
    }
}
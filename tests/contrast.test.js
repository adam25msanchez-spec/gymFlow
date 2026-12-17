
const tokens = require('../docs/disseny/tokens.json');

// Calcula la luminancia relativa de un color
function lluminancia(hex) {
    const [r, g, b] = hex.replace('#', '').match(/.{2}/g)
        .map((c) => parseInt(c, 16) / 255)
        .map((c) => (
            c <= 0.04045
                ? c / 12.92
                : ((c + 0.055) / 1.055) ** 2.4
        ));

    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// Calcula la relación de contraste
function contrast(hex1, hex2) {
    const [clar, fosc] = [
        lluminancia(hex1),
        lluminancia(hex2)
    ].sort((a, b) => b - a);

    return (clar + 0.05) / (fosc + 0.05);
}

// Pares de colores que comprobaremos
const parelles = [
    ['onPrimary', 'primary', 4.5],
    ['onSecondary', 'secondary', 4.5],
    ['onSurface', 'surface', 4.5],
    ['onError', 'error', 4.5],
    ['primary', 'surface', 3],
    ['outline', 'surface', 3]
];

describe('Contrast de la paleta de GymFlow (WCAG 2.2 AA)', () => {
    test.each(parelles)(
        '%s sobre %s >= %d:1',
        (davant, fons, minim) => {
            const ratio = contrast(
                tokens.color[davant],
                tokens.color[fons]
            );

            expect(ratio).toBeGreaterThanOrEqual(minim);
        }
    );
});

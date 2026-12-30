// Логотипы-вордмарки и прямоугольные обложки нельзя обрезать круглой маской:
// в отличие от квадратных иконок, они не вписываются в круг без потери краёв.
const RECT_LOGO_RE = /(?:hfwl-dark|fiton-dark|betterme-light|fitness30-light|joom-light|space-arena|age-of-magic|shadow-fight-3|avito-light|duolingo-light|tbank-light|pokerstars-light|winline-light|revolut-light|skyeng-light)\.(?:png|jpe?g)$/i;

export function isRectLogo(src = '') {
    return RECT_LOGO_RE.test(src);
}

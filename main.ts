input.onButtonPressed(Button.A, function () {
    if (señal == 0) {
        basic.showIcon(IconNames.Heart)
    } else {
        señal += 1
    }
})
let señal = 0
let punto = 0
basic.showArrow(ArrowNames.North)
señal += randint(1, 2)
if (0 == 0) {
    basic.showArrow(ArrowNames.North)
} else {
    basic.showArrow(ArrowNames.East)
}

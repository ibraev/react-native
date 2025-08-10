import { NavigationAction } from "@react-navigation/native"

export type HomeScreenType = {
    navigation: NavigationAction
}

export type KeyBoardType = numbers | OperatorType

export type numbers = one | two | three | fourth | five | six | seven | eigth | nine | zero | double_zero;

type one = "1";
type two = "2";
type three = "3";
type fourth = "4";
type five = "5";
type six = "6";
type seven = "7";
type eigth = "8";
type nine = "9";
type zero = "0";
type double_zero = "00";
type point = ".";




export type OperatorType = add | subtraction | percent | division | multiplication | point;

type add = "+";
type subtraction = "-";
type percent = '%';
type  division = "/";
type multiplication = "*";
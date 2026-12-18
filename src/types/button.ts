export interface IButton{
    name:string
    type:"button" | "submit" | "reset"
    onClick?:()=>void
}
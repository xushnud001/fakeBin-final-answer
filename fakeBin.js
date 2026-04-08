function fakeBin(x){
    return x.split('').map (el => el >= 5 ? '1' : '0').join('')
    
}
fakeBin('123456712983498')
import readlinesync = require("readline-sync");

export function main() {

    let opcao: number;

    while (true) {
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("               Innovation Store               ");
        console.log("          Loja de roupas e acessórios   inovadora       ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Criar Produto                        ");
        console.log("            2 - Listar Produtos                      ");
        console.log("            3 - Buscar Produto por id            ");
        console.log("            4 - Atualizar Dados          ");
        console.log("            5 - Deletar Produto                       ");
        console.log("            6 - Sair                                 ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");
        console.log("                                                     ");

        if (opcao == 6) {
            console.log("*****************************************************");
            console.log(" Innovation Store");
            
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log("\n\nCriar Produto\n\n");
                break;

            case 2:
                console.log("\n\nListar todos os Produtos\n\n");
                break;

            case 3:
                console.log("\n\nBuscar Produto  - numero\n\n");
                break;

            case 4:
                console.log("\n\nAtualizar dados do Produto\n\n");
                break;

            case 5:
                console.log("\n\nApagar um Produto\n\n");
                break;

            default:
                console.log("\nOpção Inválida!\n");
                break;
        }

        keyPress();
    }
}



function keyPress(): void {
    console.log("\nAperte enter para prosseguir...");
    readlinesync.prompt();
}

main();

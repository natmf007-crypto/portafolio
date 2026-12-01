#include<stdio.h>
#include<stdlib.h>
#include<string.h>

void limpiar_buffer(void)
{
    while(getchar() != '\n');
}

void pausa(void)
{
    printf("\nPresiona enter para continuar...\n");
    getchar();
}

struct Xpenses
    {
        char nombre[30];
        int monto;
    };

struct Xpenses *anotar_gastos(int cantidad, int nuevos, struct Xpenses *lista )
{

    int n = 0;
    int total = 0;
    struct Xpenses *temporal;
    int resultadomonto = 0;

    total = cantidad + nuevos ;

    temporal = realloc(lista, total * sizeof(struct Xpenses));
    if(temporal == NULL)
    {
         printf("No hay memoria\n");
        return NULL;
    }
    else
    {
        lista = temporal;
    }
    for(n = cantidad ; n < total; n++)
    {
        printf("Escribe el nombre del gasto:\n");
        fgets(lista[n].nombre, 30, stdin);
        if(lista[n].nombre[strlen(lista[n].nombre) - 1 ] == '\n')
        {
            lista[n].nombre[strlen(lista[n].nombre) - 1 ] = '\0';
        }
        do
        {
            printf("Escribe el monto del gasto en pesos: \n$");
            resultadomonto = scanf("%d", &lista[n].monto);
            limpiar_buffer();
            if(resultadomonto != 1 || lista[n].monto <= 0)
            {
                printf("ERROR, escribe un monto valido mayor a 0.\n");
            }
        }while(resultadomonto != 1 || lista[n].monto <= 0);
        printf("\n");

    }
    return lista;
}

void historial_gastos(struct Xpenses *lista, int cantidad,int saldo )
{
    int n = 0;
    int total = 0;
    int sumatotal = 0;
    system("clear");
    printf("======= Historial de Gastos =======\n\n");

    if(cantidad == 0)
    {
        printf("Aun no hay gastos. \n");
    }
    else
    {
        for(n = 0; n < cantidad; n++)
        {
            sumatotal = sumatotal + lista[n].monto;
            printf("%-3d %-15s $%d\n", n + 1,lista[n].nombre,lista[n].monto);
        }
        total = saldo - sumatotal;
        printf("---------------------------------------------------\n");
        printf("Total:               $%d\n", sumatotal);
        printf("---------------------------------------------------\n");
        printf("Saldo:               $%d\n", saldo);
        printf("---------------------------------------------------\n");
        printf("Balance:      $%d - $%d = %d\n", saldo ,sumatotal, total);
    }

}

int total_gastos(struct Xpenses *lista, int cantidad)
{
    int n = 0;
    int sumatotal = 0;

    if(cantidad == 0)
    {
        return 0;
    }
    else
    {
        for(n = 0; n < cantidad; n++)
        {
            sumatotal = sumatotal + lista[n].monto;
        }
    }
    return sumatotal;
}

void plazo_dias(int dias, int nuevosaldo, int meta)
{
    int resultado;
    resultado = ((meta - nuevosaldo) + (dias) - 1) / dias;
    printf("Para alcanzar tu meta tendrias que ahorrar $%d diario", resultado);

}

void plazo_meses(int meses, int nuevosaldo, int meta)
{
    int resultado;
    resultado = ((meta - nuevosaldo) + (meses) - 1) / meses;
    printf("Para alcanzar tu meta tendrias que ahorrar $%d mensualmente", resultado);


}

void plazo_years(int years, int nuevosaldo, int meta)
{
    int resultado;
    resultado = ((meta - nuevosaldo) + (years) - 1) / years;
    printf("Para alcanzar tu meta tendrias que ahorrar $%d anualmente", resultado);


}

void menucalcular_meta(int saldo, int sumatotal, int meta)
{
    int opcion;
    int dias = 0;
    int meses = 0;
    int years = 0;
    int resultadoplazo = 0;
    int resultadoscanf;
    int nuevosaldo  = 0;

    nuevosaldo = saldo - sumatotal;

    if(meta <= nuevosaldo)
    {
        printf("\n");
        system("clear");
        printf("SE HA LOGRADO LA META!\n");
        return;
    }

    system("clear");
    printf("======= MENU DEL PLAN DE AHORRO =======\n\n");

    do
    {
        system("clear");
        printf("======= Menu del plan de ahorro =======\n\n");
        printf("A que plazos quisieras llegar a tu meta ?\n");
        printf("Elije una opcion:\n");
        printf("1. Dias\n");
        printf("2. Meses\n");
        printf("3. Años\n");
        printf("4. Volver al menu principal\n");
        resultadoscanf = scanf("%d", &opcion);

        if(resultadoscanf == 1)
        {
            switch(opcion)
            {
                case 1:
                do
                {
                    system("clear");
                    printf("Escribe la cantidad de dias en los que te gustaria alcanzar tu meta:\n");
                    resultadoplazo = scanf("%d", &dias);
                    limpiar_buffer();
                    if(resultadoplazo != 1 || dias <= 0)
                    {
                        printf("ERROR, escribe un numero mayor a 0\n");
                        pausa();
                    }
                }while(resultadoplazo != 1 || dias <= 0);
                plazo_dias(dias, nuevosaldo, meta);
                pausa();
                break;
                case 2:
                do
                {
                    system("clear");
                    printf("Escribe la cantidad de meses en los que te gustaria alcanzar tu meta:\n");
                    resultadoplazo = scanf("%d", &meses);
                    limpiar_buffer();
                    if(resultadoplazo != 1 || meses <= 0)
                    {
                        printf("ERROR, escribe un numero mayor a 0\n");
                        pausa();
                    }
                }while(resultadoplazo != 1 || meses <= 0);
                plazo_meses(meses, nuevosaldo, meta);
                pausa();
                break;
                case 3:
                do
                {
                    system("clear");
                    printf("Escribe la cantidad de años en los que te gustaria alcanzar tu meta:\n");
                    resultadoplazo = scanf("%d", &years);
                    limpiar_buffer();
                    if(resultadoplazo != 1 || years <= 0)
                    {
                        printf("ERROR, escribe un numero mayor a 0\n");
                        pausa();
                    }
                }while(resultadoplazo != 1 || years <= 0);
                plazo_years(years, nuevosaldo, meta);
                pausa();
                break;
                case 4:
                system("clear");
                printf("Volviendo...\n");
                return;
                break;
                default:
                printf("Error, numero incorrecto\n");
                pausa();
            }
        }
        else
        {
            printf("ERROR, solo se permiten numeros\n");
            limpiar_buffer();
            pausa();
        }

    }while(opcion != 4);
}

void progreso_ahorro(int meta, int saldo, int sumatotal)
{
    int n = 0;
    int ahorrado  = 0;
    int barras = 0;
    int porcentaje = 0;
    ahorrado = saldo - sumatotal;

    printf("====== PROGRESO DEL PLAN DE AHORRO ======= \n\n");
    if(meta <= 0)
    {
        printf("ERROR. primero define tu meta , opcion #4.\n");
        return;
    }
    printf("Tu saldo es de $%d\n", saldo);
    printf("Tus gastos han sido de $%d\n", sumatotal);
    if(ahorrado <= 0)
    {
        printf("No hay progreso.\n");
    }
    else
    {
        porcentaje = ahorrado * 100 / meta;
         if(porcentaje > 100)
        {
            porcentaje = 100;
        }
        barras = porcentaje / 10;
        printf("Tu progreso:\n");
        printf("[");
        for(n = 0; n < barras ; n++)
        {
            printf("#");
        }
        for(n = barras ; n < 10 ; n++)
        {
            printf(".");
        }
        printf("] %d%%\n", porcentaje);


    }

}

int main()
{
    int opcion;
    int resultadoscanf;
    int resultadoscanf1;
    int resultadoscanf2;
    int resultadoscanf3;
    int ingreso = 0;
    int saldo = 0;
    int cantidad = 0;
    int nuevos = 0;
    int sumatotal = 0;
    int meta = 0;
    struct Xpenses *lista = NULL;
    struct Xpenses *temporalmain;



    do
    {

    printf("**** PROGRAMA ELABORADO POR NATHAN MARCOS FARCA **** \n\n");
    printf("     Bienvenido , presione enter para comenzar\n");

    }while(getchar() != '\n');


    do
    {
        system("clear");
        printf("====== ABACO DE FINANZAS PERSONALES ======= \n\n");
        printf("Escoje una opcion: \n");
        printf("1. Anotar mis ingresos del mes \n");
        printf("2. Anotar mis gastos del mes \n");
        printf("3. Ver a dónde se fue mi dinero\n");
        printf("4. Calcular mi meta de ahorro\n");
        printf("5. Progreso del plan de Ahorro \n");
        printf("6. Salir del programa\n");
        resultadoscanf = scanf("%d", &opcion);
        printf("\n");

        if(resultadoscanf==1)
        {
            switch(opcion)
            {
                case 1:
                do
                {
                    system("clear");
                    printf("Escribe el monto de tu ingreso en pesos: \n $");
                    resultadoscanf1 = scanf("%d", &ingreso);
                    if(resultadoscanf1 != 1 || ingreso <= 0)
                    {
                        printf("ERROR, escribe solo numeros\n");
                        limpiar_buffer();
                        pausa();
                        system("clear");
                        continue;
                    }
                }while(resultadoscanf1 != 1 || ingreso <= 0);
                saldo = saldo + ingreso;
                system("clear");
                printf("Tu ingreso se registro exitosamente. \n");
                printf("Tu saldo es de $%d pesos.\n", saldo);
                limpiar_buffer();
                pausa();
                break;

                case 2:
                do
                {
                    system("clear");
                    printf("Escribe el numero de gastos que vas a anotar: \n");
                    resultadoscanf2 = scanf("%d", &nuevos);
                    limpiar_buffer();
                    if(resultadoscanf2 != 1 || nuevos <= 0)
                    {
                        printf("ERROR, caracter invalido.\n");
                        pausa();
                        system("clear");
                        continue;
                    }
                }while(resultadoscanf2 != 1 || nuevos <= 0);
                temporalmain = anotar_gastos(cantidad, nuevos, lista);
                system("clear");
                if(temporalmain == NULL)
                {
                    printf("ERROR, no se ha podido guardar la informacion\n");
                }
                else
                {
                    cantidad = cantidad + nuevos;
                    lista = temporalmain;
                    printf("Se han registrado tus gastos exitosamente\n");
                }
                pausa();
                break;

                case 3:
                system("clear");
                historial_gastos(lista, cantidad, saldo);
                limpiar_buffer();
                pausa();
                break;

                case 4:
                do{
                    system("clear");
                    printf("Escribe tu meta de ahorro en pesos \n$");
                    resultadoscanf3 = scanf("%d", &meta);
                    if(resultadoscanf3 == 1 && meta > 0)
                    {
                        sumatotal = total_gastos(lista, cantidad);
                        menucalcular_meta(saldo, sumatotal, meta);
                    }
                    else
                    {
                        printf("ERROR. caracter invalido\n");
                        limpiar_buffer();
                        pausa();
                    }
                }while(resultadoscanf3 != 1 || meta <= 0);
                limpiar_buffer();
                pausa();
                break;

                case 5:
                system("clear");
                sumatotal = total_gastos(lista, cantidad);
                progreso_ahorro(meta, saldo, sumatotal);
                limpiar_buffer();
                pausa();
                break;

                case 6:
                free(lista);
                system("clear");
                printf("SALIENDO...\n");
                return 0;
                break;

                default :
                printf("Numero incorrecto, intenta de nuevo...\n");
                limpiar_buffer();
                pausa();
            }
        }
        else
        {
            printf("ERROR, escribe solo numeros\n");
            limpiar_buffer();
            pausa();
        }
    }while(opcion != 6);
return 0;
}

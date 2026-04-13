import { AutoIncrement, Column, DataType, ForeignKey, Model, NotNull, PrimaryKey, Table } from "sequelize-typescript";
import { Filmes } from "../filmes/filmes";
import { Clientes } from "../clientes/clientes";

@Table ({ tableName: 'locacoes' })
export class Locacoes extends Model<Locacoes> {

    @PrimaryKey
    @AutoIncrement
    @NotNull
    @Column({
        type: DataType.DOUBLE
    })
    declare locacao: number

    @ForeignKey(() => Filmes)
    @Column({
        type: DataType.INTEGER
    })
    declare filme: number

    @ForeignKey(() => Clientes)
    @Column({
        type: DataType.DOUBLE(18)
    })
    declare cliente: number

    @NotNull
    @Column({
        type: DataType.DATE
    })
    declare emissao: Date

    @Column({
        type: DataType.DATE
    })
    declare devolucao: Date

    @Column({
        type: DataType.DECIMAL(10,2)
    })
    declare valor: number
}

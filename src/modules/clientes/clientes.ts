import { AutoIncrement, Column, DataType, Model, NotNull, PrimaryKey, Table } from "sequelize-typescript";

@Table({ tableName: 'clientes' })
export class Clientes extends Model<Clientes>{

    @PrimaryKey
    @AutoIncrement
    @NotNull
    @Column({
        type: DataType.DOUBLE(18)
    })
    declare cliente: number

    @NotNull
    @Column({
        type: DataType.CHAR(30)
    })
    declare nome: string

    @Column({
        type: DataType.CHAR(40)
    })
    declare endereco: string

    @NotNull
    @Column({
        type: DataType.CHAR(15)
    })
    declare fone: string
}

import { AutoIncrement, Column, DataType, Model, NotNull, PrimaryKey, Table } from "sequelize-typescript";

@Table({ tableName: 'estilos'})
export class Estilos extends Model<Estilos>{

    @PrimaryKey
    @AutoIncrement
    @NotNull
    @Column({
        type: DataType.TINYINT
    })
    declare estilo: number

    @NotNull
    @Column({
        type: DataType.CHAR(15)
    })
    declare nome: string
}

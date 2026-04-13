import { AutoIncrement, Column, DataType, ForeignKey, Model, NotNull, PrimaryKey, Table } from "sequelize-typescript";
import { Estilos } from "../estilos/estilos";

@Table({ tableName: 'filmes'})
export class Filmes extends Model<Filmes>{

    @PrimaryKey
    @AutoIncrement
    @NotNull
    @Column({
        type: DataType.INTEGER
    })
    declare filme: number;

    @ForeignKey(() => Estilos)
    @Column({
        type: DataType.TINYINT
    })
    declare estiloId: number

    @NotNull
    @Column({
        type: DataType.CHAR(30)
    })
    declare nome: string

    @NotNull
    @Column({
        type: DataType.CHAR(4)
    })
    declare ano: string

    @NotNull
    @Column({
        type: DataType.CHAR(3)
    })
    declare duracao: string

    @NotNull
    @Column({
        type: DataType.CHAR(45)
    })
    declare foto: string

    @Column({
        type: DataType.TEXT('medium')
    })
    declare sinopse: string

    @Column({
        type: DataType.CHAR(45)
    })
    declare video: string
}

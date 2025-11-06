import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1762315703139 implements MigrationInterface {
    name = 'Init1762315703139'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "gudang" ("id" SERIAL NOT NULL, "nama" character varying NOT NULL, "user_id" integer, "product_id" integer, CONSTRAINT "PK_f194bf027ebddf4f06842e9453b" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "product" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "price" numeric NOT NULL, "user_id" integer, CONSTRAINT "PK_bebc9158e480b949565b4dc7a82" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "user" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "email" character varying NOT NULL, CONSTRAINT "PK_cace4a159ff9f2512dd42373760" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "gudang" ADD CONSTRAINT "FK_3b4e175a304472d4ec4889c5b61" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "gudang" ADD CONSTRAINT "FK_ac9d3c7bc63db7170516d8c3dc5" FOREIGN KEY ("product_id") REFERENCES "product"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "product" ADD CONSTRAINT "FK_3e59a34134d840e83c2010fac9a" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "product" DROP CONSTRAINT "FK_3e59a34134d840e83c2010fac9a"`);
        await queryRunner.query(`ALTER TABLE "gudang" DROP CONSTRAINT "FK_ac9d3c7bc63db7170516d8c3dc5"`);
        await queryRunner.query(`ALTER TABLE "gudang" DROP CONSTRAINT "FK_3b4e175a304472d4ec4889c5b61"`);
        await queryRunner.query(`DROP TABLE "user"`);
        await queryRunner.query(`DROP TABLE "product"`);
        await queryRunner.query(`DROP TABLE "gudang"`);
    }

}

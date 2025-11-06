import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1762323517279 implements MigrationInterface {
    name = 'Init1762323517279'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "gudang" DROP CONSTRAINT "FK_3b4e175a304472d4ec4889c5b61"`);
        await queryRunner.query(`ALTER TABLE "gudang" DROP CONSTRAINT "FK_ac9d3c7bc63db7170516d8c3dc5"`);
        await queryRunner.query(`ALTER TABLE "product" DROP CONSTRAINT "FK_3e59a34134d840e83c2010fac9a"`);
        await queryRunner.query(`ALTER TABLE "product" RENAME COLUMN "user_id" TO "userId"`);
        await queryRunner.query(`ALTER TABLE "gudang" DROP COLUMN "user_id"`);
        await queryRunner.query(`ALTER TABLE "gudang" DROP COLUMN "product_id"`);
        await queryRunner.query(`ALTER TABLE "gudang" ADD "userId" integer`);
        await queryRunner.query(`ALTER TABLE "gudang" ADD "productId" integer`);
        await queryRunner.query(`ALTER TABLE "gudang" ADD CONSTRAINT "FK_3612d52567ee9f5d4e1a383f636" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "gudang" ADD CONSTRAINT "FK_c09bbbeb2999277a1bf700b86c6" FOREIGN KEY ("productId") REFERENCES "product"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "product" ADD CONSTRAINT "FK_329b8ae12068b23da547d3b4798" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "product" DROP CONSTRAINT "FK_329b8ae12068b23da547d3b4798"`);
        await queryRunner.query(`ALTER TABLE "gudang" DROP CONSTRAINT "FK_c09bbbeb2999277a1bf700b86c6"`);
        await queryRunner.query(`ALTER TABLE "gudang" DROP CONSTRAINT "FK_3612d52567ee9f5d4e1a383f636"`);
        await queryRunner.query(`ALTER TABLE "gudang" DROP COLUMN "productId"`);
        await queryRunner.query(`ALTER TABLE "gudang" DROP COLUMN "userId"`);
        await queryRunner.query(`ALTER TABLE "gudang" ADD "product_id" integer`);
        await queryRunner.query(`ALTER TABLE "gudang" ADD "user_id" integer`);
        await queryRunner.query(`ALTER TABLE "product" RENAME COLUMN "userId" TO "user_id"`);
        await queryRunner.query(`ALTER TABLE "product" ADD CONSTRAINT "FK_3e59a34134d840e83c2010fac9a" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "gudang" ADD CONSTRAINT "FK_ac9d3c7bc63db7170516d8c3dc5" FOREIGN KEY ("product_id") REFERENCES "product"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "gudang" ADD CONSTRAINT "FK_3b4e175a304472d4ec4889c5b61" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

}

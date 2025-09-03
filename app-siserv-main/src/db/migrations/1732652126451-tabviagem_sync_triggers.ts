import { MigrationInterface, QueryRunner } from 'typeorm'

export class TabviagemSyncTriggers1732652126451 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        let ssql = ` CREATE TRIGGER tabviagem_sync_ins `
        ssql += ` AFTER INSERT ON TABVIAGEM `
        ssql += ` FOR EACH ROW `
        ssql += ` BEGIN `
        ssql += ` INSERT INTO TABSYNC (table_name, operation, data, status, created_at, updated_at) `
        ssql += ` VALUES ( `
        ssql += ` 'TABVIAGEM', `
        ssql += ` 'INSERT', `
        ssql += ` '{ 
    "id": ' || COALESCE(NEW.id, 'null') || ',
      "id_user": "' || COALESCE(NEW.id_user, '') || '",
      "id_sync": "' || COALESCE(NEW.id_sync, '') || '",
       "id_company": "' || COALESCE(NEW.id_company, '') || '",
      "noviagem": ' || COALESCE(NEW.noviagem, 'null') || ',
      "statusviagem": "' || COALESCE(NEW.statusviagem, '') || '",
      "data": "' || COALESCE(NEW.data, '') || '",
      "placacav": "' || COALESCE(NEW.placacav, '') || '",
      "placacar": "' || COALESCE(NEW.placacar, '') || '",
      "placacar2": "' || COALESCE(NEW.placacar2, '') || '",
      "kmpercorrer": ' || COALESCE(NEW.kmpercorrer, 'null') || ',
      "peso_carga": ' || COALESCE(NEW.peso_carga, 'null') || ',
      "especie": "' || COALESCE(NEW.especie, '') || '",
      "prod_pred": "' || COALESCE(NEW.prod_pred, '') || '",
      "vlr_mot": ' || COALESCE(NEW.vlr_mot, 'null') || ',
      "app_situacao": ' || COALESCE(NEW.app_situacao, 'null') || ',
      "end_coleta": "' || COALESCE(NEW.end_coleta, '') || '",
      "end_entrega": "' || COALESCE(NEW.end_entrega, '') || '",
      "nomcli_tom": "' || COALESCE(NEW.nomcli_tom, '') || '",
      "nomcli_contr": "' || COALESCE(NEW.nomcli_contr, '') || '",
      "nomcid_ori": "' || COALESCE(NEW.nomcid_ori, '') || '",
      "ufcid_ori": "' || COALESCE(NEW.ufcid_ori, '') || '",
      "nomcid_dest": "' || COALESCE(NEW.nomcid_dest, '') || '",
      "ufcid_dest": "' || COALESCE(NEW.ufcid_dest, '') || '",
      "tipo_reboque": "' || COALESCE(NEW.tipo_reboque, '') || '",
      "tipo_reboque2": "' || COALESCE(NEW.tipo_reboque2, '') || '",
      "dataagend": "' || COALESCE(NEW.dataagend, '') || '",
      "horaagend": "' || COALESCE(NEW.horaagend, '') || '",
      "datacoleta": "' || COALESCE(NEW.datacoleta, '') || '",
      "horacoleta": "' || COALESCE(NEW.horacoleta, '') || '",
      "list_ctrc": "' || COALESCE(NEW.list_ctrc, '') || '",
      "created_at": "' || COALESCE(NEW.created_at, '') || '",
      "updated_at": "' || COALESCE(NEW.updated_at, '') || '"
    }', `
        ssql += ` 'PENDING', `
        ssql += ` CURRENT_TIMESTAMP, `
        ssql += ` CURRENT_TIMESTAMP `
        ssql += ` ); `
        ssql += ` END; `
        await queryRunner.query(ssql)

        let ssql2 = ` CREATE TRIGGER tabviagem_sync_upd `
        ssql2 += ` AFTER UPDATE ON TABVIAGEM `
        ssql2 += ` FOR EACH ROW `
        ssql2 += ` BEGIN `
        ssql2 += ` INSERT INTO TABSYNC (table_name, operation, data, status, created_at, updated_at) `
        ssql2 += ` VALUES ( `
        ssql2 += ` 'TABVIAGEM', `
        ssql2 += ` 'UPDATE', `
        ssql2 += ` '{ 
        "id": ' || COALESCE(NEW.id, 'null') || ',
      "id_user": "' || COALESCE(NEW.id_user, '') || '",
      "id_sync": "' || COALESCE(NEW.id_sync, '') || '",
       "id_company": "' || COALESCE(NEW.id_company, '') || '",
      "noviagem": ' || COALESCE(NEW.noviagem, 'null') || ',
      "statusviagem": "' || COALESCE(NEW.statusviagem, '') || '",
      "data": "' || COALESCE(NEW.data, '') || '",
      "placacav": "' || COALESCE(NEW.placacav, '') || '",
      "placacar": "' || COALESCE(NEW.placacar, '') || '",
      "placacar2": "' || COALESCE(NEW.placacar2, '') || '",
      "kmpercorrer": ' || COALESCE(NEW.kmpercorrer, 'null') || ',
      "peso_carga": ' || COALESCE(NEW.peso_carga, 'null') || ',
      "especie": "' || COALESCE(NEW.especie, '') || '",
      "prod_pred": "' || COALESCE(NEW.prod_pred, '') || '",
      "vlr_mot": ' || COALESCE(NEW.vlr_mot, 'null') || ',
      "app_situacao": ' || COALESCE(NEW.app_situacao, 'null') || ',
      "end_coleta": "' || COALESCE(NEW.end_coleta, '') || '",
      "end_entrega": "' || COALESCE(NEW.end_entrega, '') || '",
      "nomcli_tom": "' || COALESCE(NEW.nomcli_tom, '') || '",
      "nomcli_contr": "' || COALESCE(NEW.nomcli_contr, '') || '",
      "nomcid_ori": "' || COALESCE(NEW.nomcid_ori, '') || '",
      "ufcid_ori": "' || COALESCE(NEW.ufcid_ori, '') || '",
      "nomcid_dest": "' || COALESCE(NEW.nomcid_dest, '') || '",
      "ufcid_dest": "' || COALESCE(NEW.ufcid_dest, '') || '",
      "tipo_reboque": "' || COALESCE(NEW.tipo_reboque, '') || '",
      "tipo_reboque2": "' || COALESCE(NEW.tipo_reboque2, '') || '",
      "dataagend": "' || COALESCE(NEW.dataagend, '') || '",
      "horaagend": "' || COALESCE(NEW.horaagend, '') || '",
      "datacoleta": "' || COALESCE(NEW.datacoleta, '') || '",
      "horacoleta": "' || COALESCE(NEW.horacoleta, '') || '",
      "list_ctrc": "' || COALESCE(NEW.list_ctrc, '') || '",
      "created_at": "' || COALESCE(NEW.created_at, '') || '",
      "updated_at": "' || COALESCE(NEW.updated_at, '') || '"
    }', `
        ssql2 += ` 'PENDING', `
        ssql2 += ` CURRENT_TIMESTAMP, `
        ssql2 += ` CURRENT_TIMESTAMP `
        ssql2 += ` ); `
        ssql2 += ` END; `
        await queryRunner.query(ssql2)

        let ssql3 = ` CREATE TRIGGER tabviagem_sync_del `
        ssql3 += ` AFTER DELETE ON TABVIAGEM `
        ssql3 += ` FOR EACH ROW `
        ssql3 += ` BEGIN `
        ssql3 += ` INSERT INTO TABSYNC (table_name, operation, data, status, created_at, updated_at) `
        ssql3 += ` VALUES ( `
        ssql3 += ` 'TABVIAGEM', `
        ssql3 += ` 'DELETE', `
        ssql3 += ` '{ 
         "id": ' || COALESCE(OLD.id, 'null') || ',
      "id_user": "' || COALESCE(OLD.id_user, '') || '",
      "id_sync": "' || COALESCE(OLD.id_sync, '') || '",
       "id_company": "' || COALESCE(OLD.id_company, '') || '",
      "noviagem": ' || COALESCE(OLD.noviagem, 'null') || ',
      "statusviagem": "' || COALESCE(OLD.statusviagem, '') || '",
      "data": "' || COALESCE(OLD.data, '') || '",
      "placacav": "' || COALESCE(OLD.placacav, '') || '",
      "placacar": "' || COALESCE(OLD.placacar, '') || '",
      "placacar2": "' || COALESCE(OLD.placacar2, '') || '",
      "kmpercorrer": ' || COALESCE(OLD.kmpercorrer, 'null') || ',
      "peso_carga": ' || COALESCE(OLD.peso_carga, 'null') || ',
      "especie": "' || COALESCE(OLD.especie, '') || '",
      "prod_pred": "' || COALESCE(OLD.prod_pred, '') || '",
      "vlr_mot": ' || COALESCE(OLD.vlr_mot, 'null') || ',
      "app_situacao": ' || COALESCE(OLD.app_situacao, 'null') || ',
      "end_coleta": "' || COALESCE(OLD.end_coleta, '') || '",
      "end_entrega": "' || COALESCE(OLD.end_entrega, '') || '",
      "nomcli_tom": "' || COALESCE(OLD.nomcli_tom, '') || '",
      "nomcli_contr": "' || COALESCE(OLD.nomcli_contr, '') || '",
      "nomcid_ori": "' || COALESCE(OLD.nomcid_ori, '') || '",
      "ufcid_ori": "' || COALESCE(OLD.ufcid_ori, '') || '",
      "nomcid_dest": "' || COALESCE(OLD.nomcid_dest, '') || '",
      "ufcid_dest": "' || COALESCE(OLD.ufcid_dest, '') || '",
      "tipo_reboque": "' || COALESCE(OLD.tipo_reboque, '') || '",
      "tipo_reboque2": "' || COALESCE(OLD.tipo_reboque2, '') || '",
      "dataagend": "' || COALESCE(OLD.dataagend, '') || '",
      "horaagend": "' || COALESCE(OLD.horaagend, '') || '",
      "datacoleta": "' || COALESCE(OLD.datacoleta, '') || '",
      "horacoleta": "' || COALESCE(OLD.horacoleta, '') || '",
      "list_ctrc": "' || COALESCE(OLD.list_ctrc, '') || '",
      "created_at": "' || COALESCE(OLD.created_at, '') || '",
      "updated_at": "' || COALESCE(OLD.updated_at, '') || '"
    }', `
        ssql3 += ` 'PENDING', `
        ssql3 += ` CURRENT_TIMESTAMP, `
        ssql3 += ` CURRENT_TIMESTAMP `
        ssql3 += ` ); `
        ssql3 += ` END; `
        await queryRunner.query(ssql3)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TRIGGER IF EXISTS tabviagem_sync_ins;`)
        await queryRunner.query(`DROP TRIGGER IF EXISTS tabviagem_sync_upd;`)
        await queryRunner.query(`DROP TRIGGER IF EXISTS tabviagem_sync_del;`)
    }
}

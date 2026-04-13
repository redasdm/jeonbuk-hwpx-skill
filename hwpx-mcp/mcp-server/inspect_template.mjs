import { HwpxDocument } from './dist/HwpxDocument.js';
import * as fs from 'fs';

async function inspectTemplate() {
    try {
        const docPaths = "C:/Users/redas/OneDrive/Desktop/hwpx/계획서 문서 작성 표준양식.hwpx";
        const docId = "template1";
        const hwpx = new HwpxDocument();
        await hwpx.open(docPaths, docId);
        
        const metadata = await hwpx.get_document_metadata(docId);
        const structure = await hwpx.get_document_structure(docId);
        const text = await hwpx.get_document_text(docId);
        
        fs.writeFileSync("template_inspection.json", JSON.stringify({
            metadata, structure,
            textSample: text.substring(0, 1000)
        }, null, 2));
        
        console.log("Inspection complete. Data written to template_inspection.json");
    } catch (e) {
        console.error(e);
    }
}

inspectTemplate();

import React from 'react';
import styles from './PrivacyPolicy.module.css';

export default function PrivacyPolicy() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>سياسة الخصوصية</h1>
        
        <p className={styles.introText} style={{ textAlign: 'center', fontWeight: 'bold' }}>
         نحن ملتزمون بحماية خصوصية بياناتك الشخصية والطبية، ونسعى لاستخدامها فقط
          لتحسين جودة الخدمات المقدمة لك.
         </p>

        <hr style={{ border: '0.1px solid #eee', margin: '20px 0' }} />
        
        <div className={styles.section}>
          <div className={styles.sectionTitle}><span>•</span> جمع المعلومات</div>
          <p className={styles.text}>
            قد نقوم بجمع بعض البيانات مثل الاسم ورقم الهاتف والموقع الجغرافي والمعلومات الطبية الضرورية لإتمام الحجز.
          </p>
        </div>

        <div className={styles.section}>
          <div className={styles.sectionTitle}><span>•</span> استخدام المعلومات</div>
          <p className={styles.text}>
            يتم استخدام البيانات لتأكيد الحجوزات وتحسين تجربة المستخدم والتواصل عند الحاجة.
          </p>
        </div>

        <div className={styles.section}>
          <div className={styles.sectionTitle}><span>•</span> حماية البيانات</div>
          <p className={styles.text}>
            نطبق إجراءات أمنية وتقنية متقدمة لحماية المعلومات من الوصول غير المصرح به.
          </p>
        </div>

        <div className={styles.section}>
          <div className={styles.sectionTitle}><span>•</span> مشاركة البيانات</div>
          <p className={styles.text}>
            لا يتم مشاركة بياناتك مع أي طرف ثالث إلا في حدود تقديم الخدمة أو عند الالتزام بالقوانين.
          </p>
        </div>

        <div className={styles.section}>
          <div className={styles.sectionTitle}><span>•</span> حقوق المستخدم</div>
          <p className={styles.text}>
            يحق لك طلب تعديل أو حذف بياناتك الشخصية في أي وقت من خلال التواصل مع الدعم.
          </p>
        </div>
      </div>
    </div>
    
  
  )
}

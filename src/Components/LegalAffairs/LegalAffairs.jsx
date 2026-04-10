import React from 'react'
import styles from './LegalAffairs.module.css';

export default function LegalAffairs() {
  return (
    
  <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.mainTitle}>الشؤون القانونية</h1>
        
        <p className={styles.intro}>
          تنظم هذه الشروط والأحكام استخدامك لموقعنا وخدمات الرعاية الطبية المقدمة من خلاله. باستخدامك للموقع فإنك توافق على الالتزام بجميع البنود الواردة في هذه الصفحة.
        </p>

        <div className={styles.section}>
          <div className={styles.bulletTitle}>استخدام الخدمات</div>
          <p className={styles.content}>
            يجب استخدام الموقع وخدماته بشكل قانوني وعدم إساءة استخدام أي من المزايا المتاحة.
          </p>
        </div>

        <div className={styles.section}>
          <div className={styles.bulletTitle}>دقة المعلومات</div>
          <p className={styles.content}>
            يتحمل المستخدم مسؤولية إدخال بيانات صحيحة أثناء التسجيل أو الحجز لضمان تقديم الخدمة بشكل مناسب.
          </p>
        </div>

        <div className={styles.section}>
          <div className={styles.bulletTitle}>مواعيد الحجز</div>
          <p className={styles.content}>
            يلتزم المستخدم بالحضور أو التواجد في الموعد المحدد للخدمة، ويحق للموقع اتخاذ الإجراءات المناسبة في حالة التأخير أو الغياب.
          </p>
        </div>

        <div className={styles.section}>
          <div className={styles.bulletTitle}>تعديل الخدمات</div>
          <p className={styles.content}>
            يحتفظ الموقع بالحق في تعديل أو إيقاف أي خدمة بشكل مؤقت أو دائم دون إشعار مسبق.
          </p>
        </div>

        <div className={styles.section}>
          <div className={styles.bulletTitle}>المسؤولية</div>
          <p className={styles.content}>
            الموقع يعمل كوسيط لتنظيم عملية الحجز بين المستخدم ومقدم الخدمة، ويتم تقديم الخدمات وفقاً للمعايير المهنية المتفق عليها.
          </p>
        </div>

        <div className={styles.section}>
          <div className={styles.bulletTitle}>إخلاء المسؤولية القانونية</div>
          <p className={styles.content}>
            يعمل الموقع كمنصة وسيطة لتنظيم عملية الحجز والتواصل بين المستخدمين ومقدمي خدمات الرعاية الصحية. وبمجرد إتمام الحجز أو بدء التواصل المباشر، تصبح جميع الإجراءات الطبية أو الإدارية أو المالية مسؤولية مقدم الخدمة والمستخدم فقط، ولا يُعد طرفاً في أي اتفاق، ولا يتحمل الموقع أي مسؤولية قانونية أو طبية عن الخدمات المقدمة أو نتائجها، كما لا يتحمل أي مسؤولية عن أي أضرار مباشرة أو غير مباشرة قد تنشأ نتيجة التعامل أو الاتفاق بين الطرفين، ويُعد استخدامك للموقع أو إتمامك لعملية الحجز موافقة صريحة منك على هذا الإخلاء من المسؤولية وعلى أن دور المنصة يقتصر فقط على الوساطة والتنظيم الإلكتروني للخدمة.
          </p>
        </div>
      </div>
    </div>
  );
}
import React, { useContext, useState, useEffect, useCallback } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonBackButton,
  IonImg,
  IonText,
  IonSpinner,
} from '@ionic/react';
import { useParams } from 'react-router-dom';
import { PaintingsContext } from '../../components/PaintingsContext';
import { LanguageContext } from '../../components/LanguageContext';
import { useIsMobile } from '../../hooks/useIsMobile';
import AvailablePill from '../../components/AvailablePill';
import { isAvailable, cleanTitle } from '../../utils/paintingUtils';
import './PaintingShow.scss';

const PaintingShow: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { paintings, loading } = useContext(PaintingsContext);
  const { language } = useContext(LanguageContext);
  const isMobile = useIsMobile();
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const painting = paintings.find(p => p.sys.id === id);
  const isSpanish = language === 'es';
  const englishTitle = painting ? cleanTitle(painting.title) : '';
  const displayTitle = isSpanish && painting?.spanishTitle ? painting.spanishTitle : englishTitle;

  const closeLightbox = useCallback(() => setLightboxOpen(false), []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeLightbox(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, closeLightbox]);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/gallery" />
          </IonButtons>
          <IonTitle>{loading ? '' : displayTitle}</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        {loading ? (
          <div className="painting-show-spinner">
            <IonSpinner />
          </div>
        ) : !painting ? (
          <IonText>
            <p style={{ color: '#fff', textAlign: 'center', marginTop: '2rem' }}>
              Painting not found.
            </p>
          </IonText>
        ) : (
          <>
            <div className={isMobile ? 'painting-show-mobile' : 'painting-show-desktop'}>
              <div
                className="painting-show-image-wrapper"
                onClick={() => setLightboxOpen(true)}
              >
                <IonImg
                  src={painting.imageFile?.url}
                  alt={painting.imageFile?.description}
                />
              </div>
              <div className="painting-show-info">
                <IonText>
                  <h2 className="painting-show-title">{displayTitle}</h2>
                  {isAvailable(painting.title) && <AvailablePill />}
                  {isSpanish && painting.spanishDescription ? (
                    <p className="painting-show-description">{painting.spanishDescription}</p>
                  ) : painting.imageFile?.description ? (
                    <p className="painting-show-description">{painting.imageFile.description}</p>
                  ) : null}
                  {isSpanish && painting.spanishMediaType ? (
                    <p className="painting-show-meta">{painting.spanishMediaType}</p>
                  ) : painting.mediaType ? (
                    <p className="painting-show-meta">{painting.mediaType}</p>
                  ) : null}
                  {painting.dimensions && (
                    <p className="painting-show-meta">{painting.dimensions}</p>
                  )}
                  {isAvailable(painting.title) && (
                    <a
                      className="painting-show-inquire"
                      href={`mailto:jeskb57@gmail.com?subject=Inquiry: ${encodeURIComponent(englishTitle)}`}
                    >
                      Inquire about this piece
                    </a>
                  )}
                </IonText>
              </div>
            </div>

            {lightboxOpen && (
              <div className="lightbox-overlay" onClick={closeLightbox}>
                <div className="lightbox-inner" onClick={e => e.stopPropagation()}>
                  <button className="lightbox-close" onClick={closeLightbox} aria-label="Close">
                    &#x2715;
                  </button>
                  <img
                    src={painting.imageFile?.url}
                    alt={painting.imageFile?.description}
                    className="lightbox-img"
                  />
                </div>
              </div>
            )}
          </>
        )}
      </IonContent>
    </IonPage>
  );
};

export default PaintingShow;
